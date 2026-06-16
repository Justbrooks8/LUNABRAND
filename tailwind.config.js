/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Kodchasan', 'sans-serif'],
      },
      colors: {
        luna: {
          black: '#1a1a1a',
          navy: '#1a2744',
          gunmetal: '#4a4f54',
          moss: '#5a6b4a',
          ice: '#f0f0ee',
          coolblue: '#c8d8e8',
          garnet: '#7a1a24',
          slate: '#8a8f94',
          nova: '#1a3a8a',
          coco: '#5a3a24',
          canyon: '#d47a3a',
          stone: '#f5f0e8',
        }
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      }
    },
  },
  plugins: [],
}
