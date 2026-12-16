import type { iconsMetadata } from '@cypress-design/icon-registry'
export type { WindiColor } from '@cypress-design/icon-registry'
export {
  iconAnimationCss,
  ensureIconAnimationStyles,
} from '@cypress-design/icon-registry'
export { default } from './Icon'
export { Icon } from './Icon'
export { compileReactIconProperties } from './compileProperties'
export * from './_TreeShakableIcons'
export * from './animated/index'

export type IconId = keyof typeof iconsMetadata
