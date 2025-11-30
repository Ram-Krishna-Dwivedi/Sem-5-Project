/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // Notion-inspired pastel palette
        accent: {
          blue: '#4A90E2',
          purple: '#9B59B6',
          pink: '#FF6B9D',
          green: '#52C41A',
          yellow: '#FADB14',
          orange: '#FA8C16',
        },
        // Neutral tones for the Notion aesthetic
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E8E8E8',
          300: '#D1D1D1',
          400: '#B3B3B3',
          500: '#8C8C8C',
          600: '#595959',
          700: '#404040',
          800: '#262626',
          900: '#141414',
        }
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'sidebar': 'inset -1px 0 0 rgba(0, 0, 0, 0.05)',
      },
      borderWidth: {
        'subtle': '0.5px',
      },
    },
  },
  plugins: [],
}
