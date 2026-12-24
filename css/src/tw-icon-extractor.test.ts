import { describe, it, expect } from 'vitest'
import { getHtmlAttributes, IconExtractor } from './tw-icon-extractor'

describe('getHtmlAttributes', () => {
  it('should return null if no attributes are found', () => {
    expect(getHtmlAttributes('<svg />')).toBe(null)
  })

  it('should return attributes if they are found', () => {
    expect(getHtmlAttributes('<svg fill="red" />')).toEqual({
      names: ['fill'],
      values: ['red'],
    })
  })

  it('should take care of isolated lines', () => {
    expect(getHtmlAttributes('fill="red"')).toEqual({
      names: ['fill'],
      values: ['red'],
    })
  })

  it('should take care of isolated lines with curlies', () => {
    expect(getHtmlAttributes("fill={'red'}")).toEqual({
      names: ['fill'],
      values: ['red'],
    })
  })
})

describe('IconExtractor', () => {
  it.each([
    ['a prop', '<IconObjectBook size={16} strokeColor="indigo-500" />'],
    ['a class', '<IconObjectBook className={cls} strokeColor="indigo-500" />'],
    [
      'an object',
      '<IconObjectBook style={{ top: 0 }} strokeColor="indigo-500" />',
    ],
    [
      'a parent key',
      '<li key={id}><IconObjectBook strokeColor="indigo-500" /></li>',
    ],
    [
      'an expression with strings',
      `<IconObjectBook size={big ? '24' : "16"} strokeColor="indigo-500" />`,
    ],
    [
      'an expression and curlies',
      "<IconObjectBook size={16} strokeColor={'indigo-500'} />",
    ],
  ])('should extract a color after %s in curlies', (_, line) => {
    expect(IconExtractor(line)).toContain('icon-dark-indigo-500')
  })

  it('should extract a color after a value that contains the other quote', () => {
    const ext = IconExtractor(
      `<IconObjectBook title="it's" strokeColor="indigo-500" />`,
    )
    expect(ext).toContain('icon-dark-indigo-500')
  })

  it('should extract every color around an expression', () => {
    const ext = IconExtractor(
      '<IconObjectBook strokeColor="indigo-500" size={16} fillColor="red-300" />',
    )
    expect(ext).toContain('icon-dark-indigo-500')
    expect(ext).toContain('icon-light-red-300')
  })

  it('should ignore colors chosen by an expression', () => {
    const ext = IconExtractor(
      `<IconObjectBook strokeColor={open ? 'red-300' : 'jade-300'} />`,
    )
    expect(ext.filter((c) => c.startsWith('icon-'))).toEqual([])
  })

  it('should extract colors', () => {
    const ext = IconExtractor(
      '<wind-keep fillColor="red-300" strokeColor="indigo-800" />',
    )
    expect(ext).toContain('icon-light-red-300')
    expect(ext).toContain('icon-dark-indigo-800')
  })

  it('should extract colors in curlies', () => {
    const ext = IconExtractor(
      "<wind-keep fillColor={'red-300'} strokeColor={'indigo-800'} />",
    )
    expect(ext).toContain('icon-light-red-300')
    expect(ext).toContain('icon-dark-indigo-800')
  })
})
