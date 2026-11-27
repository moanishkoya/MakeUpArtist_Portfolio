/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1EA',
        espresso: '#1A1412',
        ink: '#1F1A17',
        rose: '#B76E79',
        muted: '#8A7F77',
        hairline: 'rgba(31, 26, 23, 0.15)',
        'hairline-light': 'rgba(246, 241, 234, 0.16)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      letterSpacing: {
        label: '0.2em',
      },
    },
  },
  plugins: [],
};