/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF', // main background
        cream: '#F8FAFC', // alternate section background
        ink: { DEFAULT: '#172B25', soft: '#475569', mute: '#64748B' }, // headings, body text, small labels
        rule: '#E5E7EB', // borders
        emerald: {
          DEFAULT: '#145743', // primary forest green
          light: '#1d6b50',
          dark: '#103D30', // dark green
          night: '#103D30',
        },
        // Gold accent: DEFAULT for lines and large marks, deep for small text on white, light for text on dark green
        gold: { DEFAULT: '#A9823B', deep: '#85651d', light: '#e3c57e' },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { eyebrow: '0.22em', nav: '0.18em' },
      keyframes: {
        drawer: { '0%': { opacity: '0', transform: 'translateY(-8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { drawer: 'drawer .35s ease-out both' },
    },
  },
  plugins: [],
}
