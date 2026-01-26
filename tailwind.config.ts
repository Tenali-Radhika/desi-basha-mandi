import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Indian-themed color palette
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff9933', // Saffron - representing prosperity
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        secondary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#138808', // Green - representing agriculture
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#000080', // Deep Blue - representing trust
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        background: '#fffef7', // Warm White - representing cleanliness
        foreground: '#1f2937',
        mandi: {
          earth: '#8b4513',
          spice: '#d2691e',
          gold: '#ffd700',
          terracotta: '#e2725b',
        }
      },
      fontFamily: {
        'hindi': ['Noto Sans Devanagari', 'sans-serif'],
        'bengali': ['Noto Sans Bengali', 'sans-serif'],
        'tamil': ['Noto Sans Tamil', 'sans-serif'],
        'telugu': ['Noto Sans Telugu', 'sans-serif'],
        'gujarati': ['Noto Sans Gujarati', 'sans-serif'],
        'punjabi': ['Noto Sans Gurmukhi', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'mandi': '0.75rem',
      },
      boxShadow: {
        'mandi': '0 4px 6px -1px rgba(255, 153, 51, 0.1), 0 2px 4px -1px rgba(255, 153, 51, 0.06)',
        'mandi-lg': '0 10px 15px -3px rgba(255, 153, 51, 0.1), 0 4px 6px -2px rgba(255, 153, 51, 0.05)',
      },
    },
  },
  plugins: [],
};
export default config;
