import { it, expect, describe, vi } from 'vitest'
import { compileIcon } from './compileIcon'

vi.mock('@cypress-design/color-constants', () => {
  return {
    COLOR_PREFIXES: ['hover', 'focus'],
  }
})

describe('compileIcon', () => {
  it('should compile the body of the icon', () => {
    expect(
      compileIcon({
        name: 'object-book',
      }).body,
    ).toMatchInlineSnapshot(
      `"<path fill="#d0d2e0" d="M13 2H4a1 1 0 0 0-1 1v8h10z" class="icon-light"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 11V2H4m9 9H4m9 0v3H4m-1-3v2a1 1 0 0 0 1 1v0m-1-3V3a1 1 0 0 1 1-1v0m-1 9h1m0-9v9m0 0v3m6-9H7" class="icon-dark"/>"`,
    )
  })

  it('should keep most props', () => {
    expect(
      compileIcon({
        hoverStrokeColor: 'red-500',
        name: 'object-book',
        size: '24',
        strokeColor: 'jade-500',
      }),
    ).toMatchObject({
      hoverStrokeColor: 'red-500',
      size: '24',
      strokeColor: 'jade-500',
    })
  })

  it('should compile the needed classes', () => {
    expect(
      compileIcon({
        hoverStrokeColor: 'red-500',
        name: 'object-book',
        size: '24',
        strokeColor: 'jade-500',
      }).compiledClasses,
    ).toEqual(['icon-hover:icon-dark-red-500', 'icon-dark-jade-500'])
  })

  it('should compile interactive classes on group when the flag is on', () => {
    expect(
      compileIcon({
        name: 'object-book',
        size: '24',
        strokeColor: 'jade-500',
        hoverStrokeColor: 'red-500',
        focusStrokeColor: 'indigo-500',
        interactiveColorsOnGroup: true,
      }).compiledClasses,
    ).toEqual([
      'icon-dark-jade-500',
      'group-hover:icon-dark-red-500',
      'group-focus:icon-dark-indigo-500',
    ])
  })

  it('should eliminate interactiveColorsOnGroup', () => {
    expect(
      compileIcon({
        hoverStrokeColor: 'red-500',
        name: 'object-book',
        size: '24',
        strokeColor: 'jade-500',
        interactiveColorsOnGroup: true,
      }),
    ).not.toHaveProperty('interactiveColorsOnGroup')
  })

  it('should compile every color channel of the severity icons', () => {
    for (const name of [
      'status-severity-low',
      'status-severity-medium',
      'status-severity-high',
    ] as const) {
      expect(
        compileIcon({
          name,
          strokeColor: 'orange-600',
          fillColor: 'orange-400',
          secondaryStrokeColor: 'gray-100',
        }).compiledClasses,
      ).toEqual([
        'icon-dark-orange-600',
        'icon-light-orange-400',
        'icon-dark-secondary-gray-100',
      ])
    }
  })

  it('should let monochrome technology logos follow the stroke color', () => {
    for (const name of [
      'technology-logo-circleci',
      'technology-logo-cursor',
      'technology-logo-nextjs',
    ] as const) {
      const { body, compiledClasses } = compileIcon({
        name,
        strokeColor: 'white',
      })
      expect(body).toContain('fill="currentColor"')
      expect(body).toContain('class="icon-dark"')
      expect(compiledClasses).toEqual(['icon-dark-white'])
    }
  })

  it('should compile the stroke and fill colors of the app status icons', () => {
    for (const [name, size] of [
      ['dot-grommet', '16'],
      ['status-download-pending', '24'],
      ['status-download-done', '24'],
    ] as const) {
      const icon = compileIcon({
        name,
        strokeColor: 'jade-400',
        fillColor: 'jade-100',
      })
      expect(icon.size).toBe(size)
      expect(icon.compiledClasses).toEqual([
        'icon-dark-jade-400',
        'icon-light-jade-100',
      ])
    }
  })

  it('should draw the dark layer of the app icons with currentColor', () => {
    for (const name of [
      'dot-solid',
      'dot-grommet',
      'status-download-pending',
      'status-download-done',
      'technology-no-internet',
    ] as const) {
      const { body, defs } = compileIcon({ name })
      expect(body).toMatch(/(stroke|fill)="currentColor"/)
      expect(defs).toBeUndefined()
    }
  })

  it('should color dot-solid with the stroke color, like the other 4px dots', () => {
    const { size, compiledClasses } = compileIcon({
      name: 'dot-solid',
      strokeColor: 'gray-200',
    })
    expect(size).toBe('4')
    expect(compiledClasses).toEqual(['icon-dark-gray-200'])
  })

  it('should compile every color channel of technology-no-internet', () => {
    expect(
      compileIcon({
        name: 'technology-no-internet',
        strokeColor: 'gray-500',
        fillColor: 'gray-100',
        secondaryStrokeColor: 'red-500',
        secondaryFillColor: 'red-300',
      }),
    ).toMatchObject({
      size: '48',
      compiledClasses: [
        'icon-dark-gray-500',
        'icon-light-gray-100',
        'icon-dark-secondary-red-500',
        'icon-light-secondary-red-300',
      ],
    })
  })
})
