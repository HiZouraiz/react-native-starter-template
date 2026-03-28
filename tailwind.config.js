/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Brand palette — customize for your product
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
      },
      fontFamily: {
        // Uncomment and customize after adding fonts to assets/fonts/
        // sans: ['Inter-Regular', 'system-ui', 'sans-serif'],
        // medium: ['Inter-Medium', 'system-ui', 'sans-serif'],
        // bold: ['Inter-Bold', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
