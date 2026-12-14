import * as React from 'react'
import type { ColorIconProps } from '@cypress-design/icon-registry'
import {
  ICON_COLOR_PROP_NAMES,
  ensureIconAnimationStyles,
  hasIconAnimation,
} from '@cypress-design/icon-registry'

const getStyleRoot = (node: SVGSVGElement): Document | ShadowRoot | null => {
  const root = node.getRootNode()
  // nodeType rather than instanceof, so icons portaled into an iframe match
  if (root.nodeType === Node.DOCUMENT_NODE) return root as Document
  if (root.nodeType === Node.DOCUMENT_FRAGMENT_NODE && 'host' in root)
    return root as ShadowRoot
  return null
}

const registerAnimationStyles = (node: SVGSVGElement | null) => {
  if (!node) return
  const root = getStyleRoot(node)
  if (root) {
    ensureIconAnimationStyles(root)
    return
  }
  // The icon rendered into a detached tree. Register in its document now, and
  // again on the next frame in case the tree was then attached to a shadow
  // root. Moving an icon between roots after that isn't detected.
  ensureIconAnimationStyles(node.ownerDocument)
  node.ownerDocument.defaultView?.requestAnimationFrame(() => {
    const laterRoot = getStyleRoot(node)
    if (laterRoot) ensureIconAnimationStyles(laterRoot)
  })
}

// Returns the cleanups that React 19 callback refs give back, so a user's
// cleanup still runs when the icon detaches
function mergeRefs<T>(
  ...refs: (React.Ref<T> | undefined)[]
): React.RefCallback<T> {
  return (node) => {
    // React 18's types say callback refs return void; React 19's can return a cleanup
    const cleanups = refs.map((ref): unknown => {
      if (typeof ref === 'function') return ref(node)
      if (ref) (ref as React.MutableRefObject<T | null>).current = node
    })
    if (!cleanups.some((cleanup) => typeof cleanup === 'function')) return
    return () => {
      refs.forEach((ref, i) => {
        const cleanup = cleanups[i]
        if (typeof cleanup === 'function') (cleanup as () => void)()
        else if (typeof ref === 'function') ref(null)
        else if (ref) (ref as React.MutableRefObject<T | null>).current = null
      })
    }
  }
}

export const compileReactIconProperties = ({
  body,
  defs,
  compiledClasses,
  size,
  name,
  alt,
  ...attributes
}: {
  body: string
  alt?: string
  defs?: string
  compiledClasses: string[]
  size: string
  name: string
} & ColorIconProps &
  React.SVGProps<SVGSVGElement>) => {
  const filteredAttributes = Object.keys(attributes).reduce(
    (newAttributes, attrName) => {
      if (
        !ICON_COLOR_PROP_NAMES.includes(
          attrName as (typeof ICON_COLOR_PROP_NAMES)[number],
        ) &&
        attrName !== 'name'
      ) {
        // @ts-expect-error the ky of React's SVGProps is too broad and
        // breaks here. Since we do not need to check for it. We keep the expect error
        newAttributes[attrName] =
          attributes[attrName as keyof typeof attributes]
      }
      return newAttributes
    },
    {} as React.SVGProps<SVGSVGElement>,
  )

  // eslint-disable-next-line react-hooks/rules-of-hooks
  React.useEffect(() => {
    const iconFileId = `${name}_${size}`
    if (defs) {
      if (document.querySelector(`[data-cy-svg-defs="${iconFileId}"]`)) {
        return
      }
      const svgElement = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'svg',
      )
      svgElement.setAttribute('data-cy-svg-defs', iconFileId)
      svgElement.setAttribute('width', '0')
      svgElement.setAttribute('height', '0')
      svgElement.innerHTML = defs
      document.body.appendChild(svgElement)
    }
  }, [defs, name, size])

  // A callback ref runs before the browser paints the icon, so a
  // client-rendered icon animates from its first frame, and it gives the root
  // the icon actually renders in. Refs don't run on the server: server-rendered
  // HTML needs iconAnimationCss in the page's own CSS to spin before hydration.
  const animated = hasIconAnimation(body)
  const userRef = (filteredAttributes as { ref?: React.Ref<SVGSVGElement> }).ref
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const ref = React.useMemo(
    () =>
      !animated
        ? userRef
        : userRef
          ? mergeRefs(userRef, registerAnimationStyles)
          : registerAnimationStyles,
    [animated, userRef],
  )

  const componentProps = {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    fill: 'none',
    dangerouslySetInnerHTML: {
      __html: alt
        ? `<title>${alt.replace(/[><]/g, (s) => {
            return s === '>' ? '&gt;' : '&lt;'
          })}</title>${body}`
        : body,
    },
    className: undefined as string | undefined,
    ...filteredAttributes, // add all standard attributes back to the svg tag
    ref,
  }

  if (attributes.className) {
    compiledClasses.push(attributes.className)
  }

  if (compiledClasses.length) {
    componentProps.className = compiledClasses.join(' ')
  }

  return componentProps
}
