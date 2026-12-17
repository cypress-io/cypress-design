# Icon

## Install

```bash
npm install @cypress-design/react-icon
```

or with yarn

```bash
yarn add @cypress-design/react-icon
```

## Usage

```ts
import Icon from '@cypress-design/react-icon'
```

The simple way using the Icon component

```tsx live
import Icon from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <button className="border-1 flex items-center gap-[8px] border-red-500 p-[8px]">
      <Icon
        name="object-book"
        size="16"
        strokeColor="blue-600"
        fillColor="red-200"
        className="bg-red-100"
      />
      Read
    </button>
  )
}
```

We can also import each icon components separately. When we use named imports, the results becomes tree-shakable (more optimized).
This means that the final bundle will not contain any of the unused icons code.
Only imported icons will end up in your app or website js.

Each icon is its own module, so this holds even when your bundler doesn't minify, such as webpack with `optimization.sideEffects` and no minimizer. The generic `Icon` is the one export that brings in every icon.

To import one icon or the generic `Icon` by path, use `@cypress-design/react-icon/icons/IconObjectBook` or `@cypress-design/react-icon/Icon`. These paths are ESM only; CommonJS code imports from `@cypress-design/react-icon`.

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <IconObjectBook size="16" strokeColor="indigo-600" fillColor="red-200" />
  )
}
```

Should you need to change the color of the icon on `hover` or `focus` prefix the props with these words.

Here, the `strokeColor` will change on hover from indigo to jade

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <button>
      <IconObjectBook
        size="16"
        strokeColor="indigo-600"
        hoverStrokeColor="jade-600"
      />
    </button>
  )
}
```

If you need the `hover` or `focus` effect to be triggered on the parent group, use `interactiveColorsOnGroup`.
This prop will change all the pseudo prefixes to be group focused instead of triggered by the icon itself.

To achieve the same goal, in WindiCSS, we would use `group-hover:` instead of `hover:`.

```tsx live
import { IconObjectBook } from '@cypress-design/react-icon'

export const MyButtonWithIcon = () => {
  return (
    <button className="group flex items-center gap-[8px] hover:text-jade-800">
      <IconObjectBook
        size="48"
        strokeColor="indigo-600"
        hoverStrokeColor="jade-600"
        interactiveColorsOnGroup
      />
      Book
    </button>
  )
}
```

## Animated icons

`status-running-outline`, `status-running-simple` and `status-failing-outline` spin or pulse. The first animated icon to render adds one stylesheet to the document, or to the shadow root it renders in, and every later one reuses it. An icon rendered into a detached tree is checked again on the next frame, in case the tree was attached to a shadow root. If you attach it to a shadow root later than that, register the styles there yourself with `ensureIconAnimationStyles(shadowRoot)`, also exported from this package. You don't need `@cypress-design/css` for them to move, and they stop when the user asks for reduced motion.

With server rendering, the stylesheet only arrives once React hydrates the page, so the icons sit still until then. To have them move from the first paint, ship the CSS with your page's own styles:

```tsx
import { iconAnimationCss } from '@cypress-design/react-icon'

export const Head = () => (
  <style dangerouslySetInnerHTML={{ __html: iconAnimationCss }} />
)
```
