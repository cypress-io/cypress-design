// The shimmer band shared by ProgressBar's active fill and SpecResults'
// running tick. See ProgressBar's architecture.md ("Shimmer") for why it's a
// translated pseudo-element registered per root.

const BandPx = 160
const CycleMs = 1600

// While the document listens for `animationiteration`, which React DOM
// always does, Blink wakes the main thread for a style recalc at every
// iteration boundary. Folding many cycles into one iteration keeps that to
// once every two minutes. Each cycle eases across the fill, then snaps back
// in its last 0.1ms, when the band is off the fill at both ends.
const CyclesPerIteration = 75
const SnapMs = 0.1

function bandKeyframes(name: string): string {
  const total = CycleMs * CyclesPerIteration
  const at = (ms: number) => `${+((ms / total) * 100).toFixed(6)}%`
  const from = `transform: translateX(calc(-100% + ${BandPx}px));`
  const to = `transform: translateX(${BandPx}px);`
  let frames = ''
  for (let cycle = 0; cycle < CyclesPerIteration; cycle++) {
    frames += `${at(cycle * CycleMs)} { ${from} animation-timing-function: ease-in-out; }\n`
    frames += `${at((cycle + 1) * CycleMs - SnapMs)} { ${to} animation-timing-function: step-start; }\n`
  }
  return `@keyframes ${name} {\n${frames}100% { ${from} }\n}`
}

// The pseudo-element reaches `BandPx` past the host's left edge, with the
// band drawn at its right end. Translating it from `calc(-100% + BandPx)` to
// `BandPx` moves the band from just off the left edge to just off the right
// at any host width, and the band is never clipped by the pseudo-element
// itself, even on hosts narrower than the band.
function shimmerCss(selector: string, name: string, hostCss: string): string {
  return `
${selector} {
  position: relative;
  overflow: hidden;
  ${hostCss}
}
${selector}::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -${BandPx}px;
  right: 0;
  pointer-events: none;
  background-image: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
  background-size: ${BandPx}px 100%;
  background-position: 100% 0;
  background-repeat: no-repeat;
  animation: ${name} ${CycleMs * CyclesPerIteration}ms linear infinite;
}
${bandKeyframes(name)}
@media (prefers-reduced-motion: reduce) {
  ${selector}::after { display: none; animation: none; }
}
`
}

type StyleRoot = Document | ShadowRoot

function styleRootOf(node: Node): StyleRoot | null {
  const root = node.getRootNode()
  if (root.nodeType === Node.DOCUMENT_NODE) return root as Document
  if (root.nodeType === Node.DOCUMENT_FRAGMENT_NODE && 'host' in root) {
    return root as ShadowRoot
  }
  // Not attached yet: style the document it will most likely join.
  return node.ownerDocument
}

export interface ShimmerStyleOptions {
  /** Class that turns the shimmer on, without the dot. */
  className: string
  /** Unique `@keyframes` name. */
  animationName: string
  /** `id` of the `<style>` used where constructable stylesheets aren't supported. */
  styleId: string
  /** Extra declarations for the host element, such as its background color. */
  hostCss?: string
}

/**
 * Returns a function that registers the shimmer style in the Document or
 * ShadowRoot holding a node (the current document when called without one).
 * Each root gets it once, and it's never removed, so mounting and unmounting
 * costs nothing after the first. Builds nothing until first called.
 */
export function createShimmerStyle(options: ShimmerStyleOptions) {
  const roots = new WeakSet<StyleRoot>()
  // A constructed sheet can only be adopted in the document that built it,
  // so there's one per document, shared by its shadow roots.
  const sheets = new WeakMap<Document, CSSStyleSheet>()
  let css: string | undefined
  const getCss = () =>
    (css ??= shimmerCss(
      `.${options.className}`,
      options.animationName,
      options.hostCss ?? '',
    ))

  function adopt(root: StyleRoot, doc: Document): boolean {
    const SheetConstructor = doc.defaultView?.CSSStyleSheet
    if (
      !SheetConstructor ||
      !('adoptedStyleSheets' in root) ||
      !('replaceSync' in SheetConstructor.prototype)
    ) {
      return false
    }
    try {
      let sheet = sheets.get(doc)
      if (!sheet) {
        sheet = new SheetConstructor()
        sheet.replaceSync(getCss())
        sheets.set(doc, sheet)
      }
      // Pushing keeps every sheet the app or other libraries adopted.
      // Browsers that predate the mutable array throw, and get a <style>.
      root.adoptedStyleSheets.push(sheet)
      return true
    } catch {
      return false
    }
  }

  return function ensureShimmerStyle(node?: Node): void {
    if (typeof document === 'undefined') return
    const root = styleRootOf(node ?? document)
    if (!root || roots.has(root)) return
    roots.add(root)
    const doc =
      root.nodeType === Node.DOCUMENT_NODE
        ? (root as Document)
        : (root as ShadowRoot).ownerDocument
    if (adopt(root, doc)) return
    const style = doc.createElement('style')
    style.id = options.styleId
    style.textContent = getCss()
    if (root === doc) (doc.head ?? doc.documentElement).appendChild(style)
    else root.appendChild(style)
  }
}
