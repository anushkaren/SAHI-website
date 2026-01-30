/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sahi-teal': {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        'sahi-coral': {
          50: '#fff5f3',
          100: '#ffe8e3',
          200: '#ffd5cc',
          300: '#ffb8a8',
          400: '#ff9174',
          500: '#ff6b47',
          600: '#f4512d',
          700: '#ce3816',
          800: '#ab3016',
          900: '#8d2d19',
        },
        'sahi-cream': {
          50: '#fdfdf9',
          100: '#faf9f0',
          200: '#f5f2e0',
          300: '#ebe5c8',
          400: '#ddd3a8',
          500: '#cdc08c',
          600: '#b8a573',
          700: '#9a8860',
          800: '#7e6f51',
          900: '#675c43',
        },
      },
      fontFamily: {
        'display': ['Poppins', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
