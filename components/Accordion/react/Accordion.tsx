import React, { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { CssClasses } from '@cypress-design/constants-accordion'
import { DetailsAnimation } from '@cypress-design/details-animation'
import { IconChevronDownSmall } from '@cypress-design/react-icon'

interface AccordionProps {
  /**
   * Main indigo title.
   * [NOTE] Its color and font can be customized using `titleClassName`.
   */
  title: string
  /**
   * Second line in the heading.
   */
  description?: string | React.ReactNode
  /**
   * Icon to be displayed on the left of the the heading. Overridden by the iconEl prop, if both are provided.
   */
  icon?: React.FC<React.SVGProps<SVGSVGElement>>
  /**
   * Element to be displayed on the left of the the heading. Overrides the icon prop, if both are provided.
   */
  iconEl?: React.ReactNode
  /**
   * Should we add a vertical separator between the icon and the text.
   */
  separator?: boolean
  /**
   * Change the font and color of the heading title
   */
  titleClassName?: string
  /**
   * Change the font and color of the heading description
   */
  descriptionClassName?: string
  /**
   * Additional classes to add to the header of the accordion
   * > [NOTE] useful to change the background color of the header
   */
  headingClassName?: string
  /**
   * When using content that needs ti be edge to edge,
   * removes the content wrapper from the content.
   */
  fullWidthContent?: boolean
  /**
   * Renders the body only after the accordion first opens, then keeps it
   * mounted when it closes again. Use it for bodies that are expensive to render.
   */
  lazy?: boolean
  /**
   * Provides access to the onClick event of the summary element.
   * Allows for custom handling or cancellation of the default behavior.
   */
  onClickSummary?: (event: MouseEvent) => boolean | undefined
  /**
   * Callback triggered when the accordion toggles open or closed.
   * @param open - The new open state of the accordion.
   */
  onToggle?: (open: boolean) => void
  /**
   * Attributes added to the `<summary>` element, such as `data-cy` or `aria-*`.
   * A `className` here is added to the summary's own classes.
   * Use `onClickSummary` to handle header clicks.
   */
  summaryAttributes?: Omit<
    React.HTMLAttributes<HTMLElement>,
    'children' | 'dangerouslySetInnerHTML' | 'onClick'
  > & {
    [key: `data-${string}`]: string | number | boolean | undefined
  }
}

const Accordion: React.FC<
  AccordionProps & React.HTMLProps<HTMLDetailsElement>
> = ({
  title,
  description,
  icon: Icon,
  iconEl,
  separator = false,
  children,
  headingClassName,
  titleClassName,
  descriptionClassName,
  fullWidthContent,
  lazy = false,
  open,
  onClickSummary,
  onToggle,
  summaryAttributes,
  ...rest
}) => {
  // `<details>` gets this value for good: re-rendering `open` mid-click would
  // fight DetailsAnimation, which owns the attribute after mount.
  const [initialOpen] = useState(open)
  const [hasOpened, setHasOpened] = useState(Boolean(open))
  if (open && !hasOpened) {
    setHasOpened(true)
  }
  const isOpen = useRef(Boolean(open))
  const content = useRef<HTMLDivElement>(null)
  const animation = useRef<DetailsAnimation | null>(null)

  useEffect(() => {
    // Not from a ref on `<details>`: React 19 passes a consumer's `ref` in
    // `rest`, which would replace it.
    const details = content.current?.parentElement as HTMLDetailsElement | null
    if (!content.current || !details) return
    // Each DetailsAnimation adds its own click listener, so a second one (from
    // StrictMode running effects twice) would undo every toggle.
    animation.current ??= new DetailsAnimation(details, content.current)
    const detailsAnimation = animation.current

    // Runs the callbacks and the animation in one listener. With two, React
    // could apply a new `open` prop in between and the animation would undo it.
    detailsAnimation.onClick = (event) => {
      event.preventDefault()
      // Read before `onClickSummary`, which may change the element itself.
      const willOpen = detailsAnimation.isClosing || !details.open
      if (onClickSummary?.(event as MouseEvent) === false) return

      isOpen.current = willOpen
      detailsAnimation.content.style.overflow = 'hidden'
      if (willOpen) {
        detailsAnimation.open()
        setHasOpened(true)
      } else {
        detailsAnimation.shrink()
      }
      onToggle?.(willOpen)
    }
  }, [onClickSummary, onToggle])

  // Follow the `open` prop when it changes after mount
  useEffect(() => {
    if (isOpen.current === Boolean(open)) return
    isOpen.current = Boolean(open)
    animation.current?.setOpen(isOpen.current)
  }, [open])

  return (
    <details className={clsx(rest.className)} open={initialOpen} {...rest}>
      <summary
        {...summaryAttributes}
        className={clsx(
          CssClasses.summary,
          headingClassName ?? CssClasses.summaryColor,
          summaryAttributes?.className,
        )}
      >
        <span className={CssClasses.summaryDiv}>
          {Boolean(iconEl) && <span className={CssClasses.icon}>{iconEl}</span>}

          {Icon && !iconEl && <Icon className={CssClasses.icon} />}

          {(Icon || iconEl) && separator && (
            <span className={CssClasses.separator} role="separator" />
          )}
          <span className="flex-grow grow pr-[16px]">
            <span
              className={clsx(
                titleClassName ?? CssClasses.summaryTitleColor,
                CssClasses.summaryTitle,
              )}
            >
              {title}
            </span>
            {description && (
              <span
                className={clsx(
                  CssClasses.summaryDescription,
                  descriptionClassName ?? CssClasses.summaryDescriptionColor,
                )}
              >
                {description}
              </span>
            )}
          </span>
          <IconChevronDownSmall
            strokeColor="gray-300"
            className={clsx(
              'chevron',
              'open:icon-dark-gray-500',
              CssClasses.chevron,
            )}
          />
        </span>
      </summary>
      <div ref={content} className={CssClasses.contentWrapper}>
        {lazy && !hasOpened ? null : fullWidthContent ? (
          <>{children}</>
        ) : (
          <div className={CssClasses.content}>{children}</div>
        )}
      </div>
    </details>
  )
}

export default Accordion
