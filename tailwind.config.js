export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FEFDF8',
        beige: '#F5F1E8',
        brown: {
          50: '#FDF8F5',
          100: '#F5EDEA',
          200: '#EDD8CF',
          300: '#DFB8A0',
          400: '#C89075',
          500: '#B0704A',
          600: '#9B5C3D',
          700: '#804B32',
          800: '#6B3F2B',
          900: '#563423',
        },
      },
    },
  },
  plugins: [],
}
