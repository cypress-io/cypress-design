import { describe, expect, it } from 'vitest'
import { twMerge } from 'tailwind-merge'
import {
  CssClasses,
  CssTheme,
  RunStatusHoverBorderClasses,
  type RunResultsTheme,
} from '@cypress-design/constants-runresults'

// RunResults.tsx merges the default pill classes once, then merges the
// caller's class onto that result. Check it matches one twMerge call over
// every part, for overrides that conflict with each kind of default.
const themes = Object.keys(CssTheme) as RunResultsTheme[]
const consumerClasses = [
  'bg-gray-900',
  'bg-transparent text-white',
  'rounded-none after:rounded-none',
  'after:shadow-none hover:after:shadow-none',
  'text-[16px] px-2 mt-1',
]

describe('RunResults pill classes', () => {
  it('pre-merging the defaults keeps the list override result', () => {
    for (const theme of themes) {
      const parts = [CssClasses.list, CssTheme[theme].list]
      for (const consumer of consumerClasses) {
        expect(twMerge(twMerge(...parts), consumer)).toBe(
          twMerge(...parts, consumer),
        )
      }
    }
  })

  it('pre-merging the defaults keeps the run-status override result', () => {
    const hovers = [undefined, ...Object.values(RunStatusHoverBorderClasses)]
    for (const theme of themes) {
      for (const hover of hovers) {
        const parts = [
          CssClasses.runStatusPill,
          CssTheme[theme].runStatusPill,
          hover,
        ]
        for (const consumer of consumerClasses) {
          expect(twMerge(twMerge(...parts), consumer)).toBe(
            twMerge(...parts, consumer),
          )
        }
      }
    }
  })
})
