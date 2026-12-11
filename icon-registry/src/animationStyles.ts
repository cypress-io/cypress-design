/**
 * CSS for the animated icons (`cy-icon-spin`, `cy-icon-pulse`).
 *
 * Only `transform` is animated, on `transform-box: fill-box`, so the browser
 * runs the animations on the compositor without restyling or repainting.
 */
export const iconAnimationCss =
  '@keyframes cy-icon-spin{to{transform:rotate(360deg)}}' +
  '.cy-icon-spin{transform-box:fill-box;transform-origin:center;animation:cy-icon-spin 1s linear infinite}' +
  '@keyframes cy-icon-pulse{50%{transform:scale(1)}}' +
  '.cy-icon-pulse{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:cy-icon-pulse 1.5s linear infinite}' +
  '@media (prefers-reduced-motion:reduce){.cy-icon-spin{animation:none}.cy-icon-pulse{transform:none;animation:none}}'

const ANIMATION_CLASS_RE = /\bcy-icon-(?:spin|pulse)\b/

/**
 * Whether an icon's markup uses one of the classes in `iconAnimationCss`.
 */
export const hasIconAnimation = (markup: string) =>
  ANIMATION_CLASS_RE.test(markup)

const registeredRoots = new WeakSet<Document | ShadowRoot>()
// A constructed sheet can only be adopted by the document that created it, so
// iframes each get their own.
const sheetsByDocument = new WeakMap<Document, CSSStyleSheet>()

function getSharedSheet(doc: Document): CSSStyleSheet | undefined {
  let sheet = sheetsByDocument.get(doc)
  if (sheet) return sheet
  const SheetConstructor = doc.defaultView?.CSSStyleSheet
  try {
    sheet = new SheetConstructor!()
    sheet.replaceSync(iconAnimationCss)
  } catch {
    return undefined
  }
  sheetsByDocument.set(doc, sheet)
  return sheet
}

/**
 * Registers `iconAnimationCss` once in `root`: the document, or the shadow root
 * an icon renders in. Later calls for the same root return without touching
 * the DOM, and the styles are never removed, so mounting and unmounting
 * animated icons doesn't change the page's stylesheets.
 *
 * Uses a shared constructed stylesheet in `adoptedStyleSheets` where the
 * browser supports it, and a single `<style data-cy-icon-animations>`
 * otherwise. Without `root`, it registers in `document`, and does nothing
 * outside a browser.
 */
export function ensureIconAnimationStyles(root?: Document | ShadowRoot): void {
  const target = root ?? (typeof document === 'undefined' ? null : document)
  if (!target || registeredRoots.has(target)) return
  registeredRoots.add(target)

  const doc =
    target.nodeType === 9 ? (target as Document) : target.ownerDocument!

  const sheet = 'adoptedStyleSheets' in target ? getSharedSheet(doc) : null
  if (sheet) {
    target.adoptedStyleSheets = [...target.adoptedStyleSheets, sheet]
    return
  }

  if (target.querySelector('style[data-cy-icon-animations]')) return
  const style = doc.createElement('style')
  style.setAttribute('data-cy-icon-animations', '')
  style.textContent = iconAnimationCss
  const parent =
    target === doc ? doc.head || doc.documentElement : (target as ShadowRoot)
  parent.appendChild(style)
}
