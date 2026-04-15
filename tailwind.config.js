export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        workzen: {
          950: '#0f172a',
          900: '#111827',
          700: '#334155',
          brand: '#4f46e5',
          accent: '#06b6d4'
        }
      },
      boxShadow: {
        soft: '0 28px 80px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
}
