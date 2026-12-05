/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.jsx",
    "./main.jsx",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bgDark: '#FFFFFF',         // Pure White background
        bgCard: '#FFFFFF',         // White card surface
        primaryAccent: '#1B4332',  // Mellow Green Dark Edition Primary
        secondaryAccent: '#2D6A4F', // Mellow Green Dark Edition Secondary
        mellowSage: '#40916C',     // Soft Mellow Sage Green
        mutedText: '#64748B',      // Slate muted text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow-primary': '0 10px 30px -5px rgba(27, 67, 50, 0.24)',
        'glow-green': '0 10px 30px -5px rgba(45, 106, 79, 0.24)',
        'card-soft': '0 10px 30px -5px rgba(15, 36, 25, 0.06), 0 0 1px 1px rgba(27, 67, 50, 0.08)',
        'glass': '0 8px 32px 0 rgba(27, 67, 50, 0.08)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'aurora-glow': 'radial-gradient(circle at 50% 50%, rgba(27, 67, 50, 0.07), rgba(45, 106, 79, 0.06) 50%, transparent 80%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
