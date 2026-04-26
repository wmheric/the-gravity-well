import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Courier New', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0a0a0e',
          900: '#0e0e12',
          800: '#16161c',
          700: '#1e1e28',
          600: '#242430',
        },
        'warm-gray': {
          100: '#e4ddd4',
          200: '#cfc9c0',
          300: '#bab4ac',
          400: '#a09a94',
          500: '#827c76',
          600: '#62605a',
          700: '#484440',
        },
        steel: {
          300: '#a4cce0',
          400: '#7aa4c0',
          500: '#5a88a8',
          600: '#3d6a88',
          700: '#264d68',
          800: '#163448',
          900: '#0c2030',
        },
        amber: {
          300: '#d4a870',
          400: '#c4905a',
          500: '#b07a45',
        },
      },
    },
  },
  plugins: [],
}

export default config
