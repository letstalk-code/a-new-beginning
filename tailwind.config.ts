import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          600: '#3E4C35',
          700: '#44503B',
          800: '#33402B',
          900: '#2A3423',
        },
        olive: {
          700: '#4F5148',
        },
        sage: {
          100: '#DFE6D6',
          300: '#9FA58F',
          500: '#8FA37F',
        },
        khaki: {
          300: '#9A906E',
        },
        terra: {
          400: '#B98A63',
          500: '#B07C54',
          700: '#8A5F3D',
          800: '#74502F',
        },
        sand: {
          100: '#F1EBDF',
          200: '#CCC8B7',
        },
        cream: '#FAF6EF',
        ink: '#1F2419',
        muted: '#7D7264',
      },
      borderRadius: {
        card: '20px',
      },
      fontFamily: {
        heading: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-jakarta)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
