/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#fcf8ff',
        surface: '#fcf8ff',
        'surface-container': '#f0ecf9',
        'surface-container-low': '#f6f2ff',
        'surface-container-high': '#eae6f3',
        'surface-container-lowest': '#ffffff',
        'surface-dim': '#dcd8e5',
        'surface-variant': '#e4e1ee',
        primary: '#4d41df',
        'primary-container': '#675df9',
        'primary-fixed': '#e3dfff',
        'on-primary': '#ffffff',
        'on-primary-fixed-variant': '#3622ca',
        'on-surface': '#1b1b24',
        'on-surface-variant': '#464555',
        outline: '#777587',
        'outline-variant': '#c7c4d8',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '3rem',
        'lg': '2rem',
        'md': '1.5rem',
        'full': '9999px',
      },
      backgroundImage: {
        'signature-gradient': 'linear-gradient(135deg, #4d41df, #675df9)',
      },
      boxShadow: {
        'ambient': '0 32px 48px -12px rgba(27, 27, 36, 0.06)',
      }
    },
  },
  plugins: [],
}
