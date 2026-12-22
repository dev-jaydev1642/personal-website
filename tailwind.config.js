import animate from 'tailwindcss-animate'

const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`
const pair = (background, text) => ({ DEFAULT: themed(background), foreground: themed(text) })

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', '"Nirmala UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Nirmala UI"', 'monospace'],
      },
      // Each colour has a dark and a light value in src/index.css
      colors: {
        ...Object.fromEntries(
          ['page', 'line', 'ink', 'soft', 'on', 'blue', 'green', 'amber', 'coral'].map((c) => [c, themed(c)])
        ),
        // Names that the shadcn/ui components use
        background: themed('page'),
        foreground: themed('ink'),
        card: pair('card', 'ink'),
        primary: pair('ink', 'page'),
        secondary: pair('line', 'ink'),
        muted: pair('line', 'soft'),
        accent: pair('line', 'ink'),
        destructive: pair('coral', 'on'),
        border: themed('line'),
        input: themed('line'),
        ring: themed('amber'),
      },
    },
  },
  plugins: [animate],
}
