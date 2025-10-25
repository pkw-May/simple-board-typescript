/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: 'rgb(255, 255, 255)',
        lightGray: 'rgb(240, 240, 240)',
        gray: 'rgb(200, 200, 200)',
        darkGray: 'rgb(150, 150, 150)',
        orange: 'rgb(255, 165, 0)',
        skyblue: 'rgb(51, 215, 255)',
        red: 'rgb(255, 51, 138)',
        green: 'rgb(51, 255, 162)',
        bgBlack: '#3c4756',
        black: '#313a47',
      },
      borderRadius: {
        'basic': '5px',
        'round': '8px',
      },
      fontFamily: {
        'noto': ['NotoSansKR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
