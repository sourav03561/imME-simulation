/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        imme: {
          bg: '#050D12',
          secondary: '#091B20',
          card: '#10252B',
          elevated: '#19363D',
          accent: '#00E5A0',
          accent2: '#00BFA5',
          text: '#F5F8FA',
          text2: '#94A8AE',
          muted: '#647C85',
          border: '#254047',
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
