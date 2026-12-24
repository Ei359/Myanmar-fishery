/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B2545',
        ocean: '#0077B6',
        teal: '#009688',
        surface: '#F5F8FC',
        ink: '#1E293B',
        muted: '#64748B',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 36px rgba(11, 37, 69, 0.08)',
      },
    },
  },
  plugins: [],
}
