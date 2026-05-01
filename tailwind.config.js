/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4b22b8',
          light: '#6b3fd4',
          pale: '#ede8ff',
        },
        dark: '#1a1a2e',
        kween: {
          bg: '#f7f4f0',
          muted: '#7f768f',
          border: 'rgba(75,34,184,0.13)',
        },
      },
      fontFamily: {
        sans: ['"Segoe UI"', '"Trebuchet MS"', 'sans-serif'],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
      boxShadow: {
        kween: '0 18px 40px rgba(75,34,184,0.1)',
        shell: '0 28px 70px rgba(25,18,53,0.14)',
      },
      keyframes: {
        pageIn: {
          from: { transform: 'translateX(18px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        slideCarousel: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        pageIn: 'pageIn 300ms ease',
        carousel: 'slideCarousel 22s linear infinite',
      },
    },
  },
  plugins: [],
};
