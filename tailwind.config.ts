import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e9edff',
          200: '#cdd6ff',
          300: '#a5b4ff',
          400: '#7d90ff',
          500: '#566bff',
          600: '#3c4bdb',
          700: '#2d39a8',
          800: '#232e7e',
          900: '#1e295f',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
