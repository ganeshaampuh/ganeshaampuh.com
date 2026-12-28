import type { Config } from 'tailwindcss'
import tailwindAnimate from 'tailwindcss-animate'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Values live in globals.css and switch with the theme.
        page: 'rgb(var(--page) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',

        // Loud in both themes. Text on top of these is always black.
        yellow: '#ffd23f',
        pink: '#ff6b6b',
        blue: '#74b9ff',
        green: '#88d498',
      },
      borderWidth: {
        3: '3px',
      },
      boxShadow: {
        sm: '3px 3px 0 0 rgb(var(--ink))',
        DEFAULT: '5px 5px 0 0 rgb(var(--ink))',
        lg: '8px 8px 0 0 rgb(var(--ink))',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        grotesk: ['var(--font-grotesk)', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      screens: {
        coarse: { raw: '(pointer: coarse)' },
      },
    },
  },
  darkMode: 'class',
  plugins: [tailwindAnimate],
}
export default config
