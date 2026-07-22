# Zaika AI

Welcome to **Zaika AI**! Your personal AI-powered sous-chef, designed to help you discover, cook, and manage your daily meals with intelligent mood-based recommendations and global cuisine staples.

## Features
- 🥘 **Mood-Based Recommender:** Tell the AI how you are feeling, and it will craft the perfect recipe tailored to your mood.
- 🌍 **Global Cuisines:** Explore a curated collection of staples from Indian, Mediterranean, Greek, Spanish, and Nepali cuisines.
- 🤖 **AI Recipe Generation:** Generate custom recipes using the power of Google Gemini AI.
- 🔒 **Passwordless Authentication:** Secure, frictionless login using OTPs sent directly to your email.
- 📱 **Responsive & Animated UI:** Built with Next.js, Tailwind CSS, and Framer Motion for a sleek, interactive experience.

## Tech Stack
- **Frontend:** Next.js 14, React, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes, NextAuth.js
- **Database:** MongoDB, Mongoose
- **AI:** Google Gemini API
- **Email:** Nodemailer

## Getting Started

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Set up your environment variables (`.env.local`):
   ```env
   MONGODB_URI=your_mongodb_connection_string
   GOOGLE_GEMINI_API_KEY=your_gemini_api_key
   AUTH_SECRET=your_nextauth_secret
   
   # Optional Email configuration for OTP
   EMAIL_SERVER_USER=your_email
   EMAIL_SERVER_PASSWORD=your_app_password
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
