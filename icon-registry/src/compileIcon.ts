import { camelCase } from 'lodash-es'
import type { OpenIconProps, IconProps } from './iconProps'
import { iconsMetadata, iconSet } from './iconsData'
import { getComponentAttributes } from './componentAttributes'
import { hasIconAnimation, iconAnimationCss } from './animationStyles'

export interface CompileIconOptions {
  /**
   * Put the animation CSS in a `<style>` at the start of an animated icon's
   * body. Use it only where no page stylesheet reaches the icon, such as an
   * SVG file or an `<img>` data URL: on a page, each icon that carries its
   * own `<style>` restyles the whole document when it mounts or unmounts.
   * Call `ensureIconAnimationStyles()` on pages instead.
   */
  inlineAnimationStyles?: boolean
}

export const compileIcon = (
  props: Omit<OpenIconProps, 'name'> & Pick<IconProps, 'name'>,
  { inlineAnimationStyles = false }: CompileIconOptions = {},
) => {
  const { interactiveColorsOnGroup, name, ...cleanProps } = props
  const { availableSizes } = iconsMetadata[name]

  const { sizeWithDefault, compiledClasses } = getComponentAttributes({
    ...cleanProps,
    availableSizes,
    interactiveColorsOnGroup,
  })

  const nameWithSize = camelCase(`${name}_x${sizeWithDefault}`)
  const iconData = iconSet.find((i) => i.name === nameWithSize)
  if (!iconData) {
    throw new Error(`icon '${name}' at size ${sizeWithDefault} not found`)
  }

  // SVGO always brings defs to the end of the file
  // so we can split the file in two parts
  // and use the first part as the body
  const defsStart = iconData.data.indexOf('<defs>')
  const body =
    defsStart >= 0 ? iconData.data.slice(0, defsStart) : iconData.data

  return {
    ...cleanProps,
    name,
    size: sizeWithDefault,
    compiledClasses,
    body:
      inlineAnimationStyles && hasIconAnimation(body)
        ? `<style>${iconAnimationCss}</style>${body}`
        : body,
    defs: defsStart >= 0 ? iconData.data.slice(defsStart) : undefined,
  }
}
