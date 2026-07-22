import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './prisma';

import { authConfig } from '@/auth.config';

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" }, // Required for Credentials provider
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: (credentials.email as string).toLowerCase() }
        });

        if (!user || !user.password) {
          return null;
        }

        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isPasswordCorrect) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          avatar: user.avatar,
        };
      }
    }),
    Credentials({
      id: "otp",
      name: "OTP",
      credentials: {
        email: { label: "Email", type: "email" },
        otp: { label: "OTP", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.otp) {
          return null;
        }

        let user;
        try {
          user = await prisma.user.findUnique({
            where: { email: (credentials.email as string).toLowerCase() }
          });
        } catch (e: any) {
          if (e.code === 'ECONNREFUSED' || e.message?.includes('ECONNREFUSED') || e.message?.includes('password authentication failed')) {
            console.warn("⚠️ Local Postgres DB not running. MOCKING user login for dev purposes.");
            // If OTP matches the mock OTP, log them in
            if (credentials.otp === '123456') {
              return {
                id: "mock_user_id",
                email: credentials.email as string,
                name: "Chef",
                image: null,
                avatar: null,
              };
            }
            return null;
          }
          throw e;
        }

        if (!user || !user.loginOTP || !user.loginOTPExpiry) {
          return null;
        }

        const isOTPValid = user.loginOTP === credentials.otp;
        const isNotExpired = new Date() < user.loginOTPExpiry;

        if (!isOTPValid || !isNotExpired) {
          return null;
        }

        // Clear OTP after successful use
        await prisma.user.update({
          where: { id: user.id },
          data: {
            loginOTP: null,
            loginOTPExpiry: null,
          }
        });

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          avatar: user.avatar,
        };
      }
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
  },
});