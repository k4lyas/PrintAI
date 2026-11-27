/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#1D5BFF',
          'blue-hover': '#1648CC',
          bg: '#F4F6FA',
          border: '#E2E8F0',
          text: '#0F172A',
          muted: '#64748B',
        },
      },
    },
  },
  plugins: [],
};
