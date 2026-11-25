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
        // Main backgrounds
        'mb-ivory': '#F3EEE5',
        'mb-paper': '#F8F5EF',
        'mb-warm-beige': '#E9E1D5',

        // Green palette
        'mb-forest': '#17271C',
        'mb-deep-green': '#101D14',
        'mb-moss': '#526B43',
        'mb-sage': '#82936D',
        'mb-pale-sage': '#E6E9DF',

        // Pink palette
        'mb-dusty-rose': '#D5A3A5',
        'mb-soft-pink': '#E8C5C5',
        'mb-pale-pink': '#F1DFDB',
        'mb-rose-shadow': '#B98589',

        // Neutral colors
        'mb-text': '#29362B',
        'mb-muted': '#77766E',
        'mb-border': '#D9D2C6',
        'mb-white': '#FFFFFF',
      },
      fontFamily: {
        // We will load Instrument Serif and Manrope in the layout
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'mb-sm': '4px',
        'mb-md': '8px',
        'mb-lg': '12px',
      },
      boxShadow: {
        'mb-soft': '0 8px 30px rgba(45, 43, 34, 0.045)',
        'mb-hover': '0 12px 35px rgba(45, 43, 34, 0.09)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};

export default config;
