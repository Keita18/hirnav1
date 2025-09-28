import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          900: '#1C1A3A',
          700: '#2A2857',
        },
        copper: {
          600: '#C77B3D',
          700: '#A7632F',
        },
        slate: {
          700: '#374151',
          500: '#6B7280',
          300: '#D1D5DB',
        },
        bg: '#F8FAFC',
        ink: '#0B0C10',
      },
      borderRadius: {
        DEFAULT: '12px',
        lg: '16px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 4px 12px rgba(28, 26, 58, 0.12)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
      },
    },
  },
  plugins: [],
}

export default config
