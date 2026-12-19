
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        midnight: '#0B1222',
        slate: '#202B40',
        ivory: '#F0E8D9',
        gold: '#D6BD8A',
        'gold-soft': '#E5D2AA',
        lavender: '#A99ABF',
        amber: '#E5A353',
        muted: '#9FA9BD',
      },
    },
  },
  plugins: [],
};
