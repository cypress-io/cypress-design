import { describe, expect, it } from 'vitest'
import { twMerge } from 'tailwind-merge'
import {
  buildProgressBarView,
  CssFillColorClasses,
  CssSizeClasses,
  CssTrackClasses,
  type ProgressBarColor,
  type ProgressBarSize,
  type ProgressBarTheme,
} from '../constants/src/index'

// ProgressBar.tsx skips twMerge when the caller passes no class. That's only
// safe while the preset classes never conflict, so check every combination.
const themes = Object.keys(CssTrackClasses) as ProgressBarTheme[]
const sizes = Object.keys(CssSizeClasses) as ProgressBarSize[]
const colors = Object.keys(CssFillColorClasses.light) as ProgressBarColor[]

describe('ProgressBar preset classes', () => {
  it('never conflict on the track', () => {
    for (const theme of themes) {
      for (const size of sizes) {
        const { trackClasses } = buildProgressBarView({ theme, size, value: 1 })
        expect(twMerge(trackClasses)).toBe(trackClasses)
      }
    }
  })

  it('never conflict on a fill, and leave the caller class last', () => {
    for (const theme of themes) {
      for (const color of colors) {
        for (const active of [false, true]) {
          // Two segments, so one fill is last and one is not.
          const view = buildProgressBarView({
            theme,
            active,
            segments: [
              { value: 1, color },
              { value: 1, color, className: 'bg-teal-600' },
            ],
          })
          for (const { classes } of view.fills) {
            const presets = classes.slice(0, -1)
            const joined = presets.filter(Boolean).join(' ')
            expect(twMerge(...presets)).toBe(joined)
          }
          expect(view.fills[1].classes.at(-1)).toBe('bg-teal-600')
        }
      }
    }
  })
})
