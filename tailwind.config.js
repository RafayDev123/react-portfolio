export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: '#111111',
        paper: '#ffffff',
        warm: '#f7f5f0',
        grey: '#6b6b6b',
      },
    },
  },
  plugins: [],
};
