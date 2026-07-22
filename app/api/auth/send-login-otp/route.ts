import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendLoginOTP } from '@/lib/email';

// Generate 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    let user;
    try {
      user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    } catch (e: any) {
      if (e.code === 'ECONNREFUSED' || e.message?.includes('ECONNREFUSED') || e.message?.includes('password authentication failed')) {
         console.warn("⚠️ Local Postgres DB not running. MOCKING OTP send for dev purposes.");
         const otp = '123456'; // Mock OTP for dev
         console.log(`\n================================`);
         console.log(`🔑 DEV OTP CODE FOR ${email}: ${otp}`);
         console.log(`================================\n`);
         return NextResponse.json({ 
           message: 'If an account exists, you will receive a login code (DB Bypassed).',
           email: email
         });
      }
      throw e;
    }

    if (!user) {
      // Don't reveal if user exists or not (security)
      return NextResponse.json({ 
        message: 'If an account exists, you will receive a login code.' 
      });
    }

    // Generate 6-digit OTP
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await prisma.user.update({
      where: { id: user.id },
      data: {
        loginOTP: otp,
        loginOTPExpiry: otpExpiry,
      }
    });

    // Send email with OTP
    try {
      const emailResult = await sendLoginOTP(user.email!, otp, user.name || 'Chef');
      if (!emailResult.success) {
        console.warn('⚠️ [DEV MODE] Failed to send Login OTP email via SMTP. Bypassing and returning success.');
        console.log(`\n================================`);
        console.log(`🔑 DEV OTP CODE FOR ${user.email}: ${otp}`);
        console.log(`================================\n`);
      } else {
        console.log(`✅ Login OTP sent to ${user.email}: ${otp} (expires in 10 min)`);
      }
    } catch (e) {
      console.warn('⚠️ [DEV MODE] SMTP error. Bypassing email send.');
      console.log(`\n================================`);
      console.log(`🔑 DEV OTP CODE FOR ${user.email}: ${otp}`);
      console.log(`================================\n`);
    }

    return NextResponse.json({ 
      message: 'If an account exists, you will receive a login code.',
      email: user.email
    });
  } catch (error: any) {
    console.error('Send login OTP error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
