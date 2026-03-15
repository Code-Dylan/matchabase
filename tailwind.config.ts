import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        'matcha-dark': '#2C3E2C',
        'matcha': '#4A7C59',
        'matcha-light': '#E8F5E9',
        
        // Neutral
        'cream': '#F5F1E8',
        'text-primary': '#1A1A1A',
        'text-secondary': '#666666',
        
        // Accent
        'gold': '#D4AF37',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};

export default config;
