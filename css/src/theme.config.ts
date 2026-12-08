import type { Config } from 'tailwindcss'
import { colors } from './colors'
import { cyFonts } from './font-constants'

function defineTheme(theme: Config['theme']) {
  return theme
}

export default defineTheme({
  extend: {
    borderRadius: {
      DEFAULT: '4px',
      md: '4px',
    },
    fontFamily: {
      ...cyFonts,
    },
    colors,
    cursor: {
      'ew-resize': 'ew-resize',
    },
    boxShadow: {
      dropdown: '0 1px 3px 0 rgba(0, 0, 0, 0.2)',
      'marketing-card': '0 2px 12px 0 rgba(0, 0, 0, 0.06)',
      'ring-hover': '0 0 0 2px rgba(0, 0, 0, 0.2)',
      'ring-focus': '0 0 0 3px rgba(0, 0, 0, 0.2)',
      tooltip: '0 0 4px rgba(0, 0, 0, 0.25)',
    },
    keyframes: {
      // Grows and shrinks the Spinner's ring arc while it travels around the
      // circle. Dash lengths sum to 145, just over the ring's circumference
      // (r=23), so exactly one arc shows at a time.
      'spinner-dash': {
        '0%': { strokeDasharray: '30 115', strokeDashoffset: '145' },
        '20%': { strokeDasharray: '45 100' },
        '67%': { strokeDasharray: '10 135', strokeDashoffset: '50' },
        '100%': { strokeDasharray: '30 115', strokeDashoffset: '0' },
      },
    },
    animation: {
      'spinner-dash': 'spinner-dash 1s linear infinite',
    },
  },
})
