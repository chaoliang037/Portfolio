/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ffffff',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(90deg, #7c3aed 0%, #06b6d4 100%)',
      },
    },
  },
  plugins: [],
}
