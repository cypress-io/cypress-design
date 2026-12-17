import type { SVGProps } from 'react'
import { getComponentAttributes } from '@cypress-design/icon-registry'
import type { OpenIconProps } from '@cypress-design/icon-registry'
import { compileReactIconProperties } from './compileProperties'

export function useIconProps(
  props: Omit<OpenIconProps, 'name'> & SVGProps<SVGSVGElement>,
  iconBodiesAndDefs: Record<string, { body: string; defs?: string }>,
  availableSizes: string[],
  name: string,
) {
  const { interactiveColorsOnGroup, ...cleanProps } = props

  const { sizeWithDefault: size, compiledClasses } = getComponentAttributes({
    ...cleanProps,
    availableSizes,
    interactiveColorsOnGroup,
  })

  const { body, defs } = iconBodiesAndDefs[size] || {}
  if (!body) {
    throw Error(`Icon "${name}" is not available in size ${size}`)
  }

  return compileReactIconProperties({
    ...cleanProps,
    name,
    size,
    body,
    defs,
    compiledClasses,
  })
}
