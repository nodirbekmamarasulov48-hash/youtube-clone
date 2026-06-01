/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yt: {
          red:      '#ff0000',
          dark:     '#0f0f0f',
          surface:  '#212121',
          surface2: '#181818',
          border:   '#303030',
          text:     '#f1f1f1',
          text2:    '#aaaaaa',
          text3:    '#717171',
          blue:     '#3ea6ff',
        },
      },
      screens: { xs: '475px' },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { transform: 'translateX(-100%)' },
          to:   { transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        shimmer:  'shimmer 1.5s infinite',
        fadeUp:   'fadeUp 0.3s ease forwards',
        slideIn:  'slideIn 0.25s ease',
        scaleIn:  'scaleIn 0.15s ease',
      },
    },
  },
  plugins: [],
}
