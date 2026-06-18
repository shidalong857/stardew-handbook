/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        farm: {
          bg: '#fdf6e3',
          surface: '#f5ecd7',
          border: '#d4c5a0',
          text: '#3e3626',
          text2: '#6b5e3e',
          green: '#6b8e3a',
          orange: '#c48b3a',
          blue: '#4a8bb5',
          danger: '#c0392b',
          gold: '#c49b2a',
          header: '#5c3d2e',
          headerText: '#f0d9a0',
          nav: '#3e2b1c',
          navText: '#e8d5b0',
        },
        spring: { bg: '#f0b8d0', text: '#8b2252' },
        summer: { bg: '#f0d060', text: '#8b6914' },
        fall: { bg: '#e0a060', text: '#6b3010' },
        winter: { bg: '#b0d8f0', text: '#1a5070' },
        dark: {
          bg: '#1a1510',
          surface: '#2a2218',
          border: '#4a3d28',
          text: '#e0d8c8',
          text2: '#b0a080',
          green: '#7eb440',
          orange: '#d49938',
          blue: '#5aa0cc',
        }
      },
      fontFamily: {
        sans: ['Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'fadeIn': 'fadeIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
