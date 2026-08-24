/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        prego: {
          ink: '#352F3D',
          plum: '#6A5A78',
          pink: '#E58A9A',
          blush: '#F8E6EA',
          sage: '#8FAE83',
          mint: '#E7F0E5',
          gold: '#F4B85F',
          cream: '#FFF9F5',
          paper: '#FFFFFF',
          lilac: '#EEE9F5',
          muted: '#756E7E',
          line: '#E6DDE5',
          danger: '#C85D67',
          darkSage: '#5D7D62'
        }
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ]
      },
      boxShadow: {
        card: '0 1px 2px rgba(53,47,61,0.04), 0 4px 16px rgba(53,47,61,0.06)'
      }
    }
  },
  plugins: []
};
