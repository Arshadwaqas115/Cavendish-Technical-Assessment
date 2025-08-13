import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        cards: 'repeat(auto-fill,minmax(220px,1fr))'
      }
    },
  },
  plugins: [],
} satisfies Config
