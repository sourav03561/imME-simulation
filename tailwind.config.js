/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        imme: {
          outer: 'rgb(var(--imme-outer) / <alpha-value>)',
          bg: 'rgb(var(--imme-bg) / <alpha-value>)',
          secondary: 'rgb(var(--imme-secondary) / <alpha-value>)',
          card: 'rgb(var(--imme-card) / <alpha-value>)',
          elevated: 'rgb(var(--imme-elevated) / <alpha-value>)',
          accent: 'rgb(var(--imme-accent) / <alpha-value>)',
          accent2: 'rgb(var(--imme-accent2) / <alpha-value>)',
          'on-accent': 'rgb(var(--imme-on-accent) / <alpha-value>)',
          text: 'rgb(var(--imme-text) / <alpha-value>)',
          text2: 'rgb(var(--imme-text2) / <alpha-value>)',
          muted: 'rgb(var(--imme-muted) / <alpha-value>)',
          border: 'rgb(var(--imme-border) / <alpha-value>)',
          danger: 'rgb(var(--imme-danger) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
      },
    },
  },
  plugins: [],
};
