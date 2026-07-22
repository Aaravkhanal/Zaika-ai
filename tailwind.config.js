/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'zaika-primary': '#FF4545',
        'zaika-accent': '#FFC800',
        'zaika-navy': '#101827',
        'zaika-bg': '#FAFAF7',
        'zaika-surface': '#FFFFFF',
        'zaika-surface-hover': '#F3F4F6',
        'zaika-border': '#E5E7EB',
        'zaika-ai-yellow': '#FFC72C',
        'zaika-ai-red': '#FF4545',
        'zaika-ai-black': '#101827',
      },
      boxShadow: {
        'subtle': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'subtle-hover': '0 10px 30px rgba(0, 0, 0, 0.08)',
        'sleek': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'sleek-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'brutal': '4px 4px 0px 0px #101827',
        'brutal-lg': '8px 8px 0px 0px #101827',
        'brutal-sm': '2px 2px 0px 0px #101827',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      }
    },
  },
  plugins: [],
};