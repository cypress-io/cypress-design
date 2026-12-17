import * as React from 'react'
import { COLORS } from '@cypress-design/constants-spinner'
import styles from './Spinner.module.css'

function uid() {
  return String(Date.now().toString(32) + Math.random().toString(16)).replace(
    /\./g,
    '',
  )
}

const ANNOUNCE_DELAY_MS = 100

interface SpinnerProps {
  variant?: keyof typeof COLORS
  /**
   * Text announced to assistive technology while the spinner is shown.
   * Pass `null` when the spinner sits inside a control that already has its
   * own accessible name, such as a loading button.
   * @default 'Loading'
   */
  label?: string | null
}

export const Spinner: React.FC<SpinnerProps> = ({
  variant = 'light',
  label = 'Loading',
}) => {
  const [id] = React.useState(uid)
  // Screen readers announce changes to a live region, not the text it is
  // created with, so each time a label appears the status mounts empty and
  // gets its text later. An effect alone isn't late enough: after a click,
  // React runs it before the browser paints, and the region and text reach
  // the accessibility tree together. 100ms matches React Aria's live announcer.
  const hasLabel = Boolean(label)
  const [announced, setAnnounced] = React.useState(false)
  // Reset during render, not in an effect, so a label that disappears and
  // returns can never mount its status with the old text still in it.
  const [prevHasLabel, setPrevHasLabel] = React.useState(hasLabel)
  if (hasLabel !== prevHasLabel) {
    setPrevHasLabel(hasLabel)
    setAnnounced(false)
  }
  React.useEffect(() => {
    if (!hasLabel) return
    const timeout = setTimeout(() => setAnnounced(true), ANNOUNCE_DELAY_MS)
    return () => clearTimeout(timeout)
  }, [hasLabel])

  const colors = COLORS[variant]
  return (
    <>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        className={styles.spinner}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <mask id={id}>
            <path
              d="M37.3061 16.0737L32.658 27.8353L27.979 16.0737H24.1514L30.7133 32.1268L26.0446 43.449L25.828 43.963C25.6788 44.3224 25.3533 44.5752 24.9776 44.6273C24.6537 44.6423 24.3277 44.65 24 44.65C23.9323 44.65 23.8647 44.6497 23.7972 44.649C12.4859 44.5402 3.35 35.337 3.35 24C3.35 12.5953 12.5953 3.35 24 3.35C35.4047 3.35 44.65 12.5953 44.65 24C44.65 32.5719 39.4271 39.924 31.99 43.0474L30.7772 45.9958C30.5987 46.43 30.3755 46.8377 30.1141 47.2142C40.4075 44.5105 48 35.1419 48 24C48 10.7452 37.2548 0 24 0C10.7452 0 0 10.7452 0 24C0 37.1872 10.6357 47.8902 23.7972 47.9992C23.8247 47.9994 25.0196 47.9794 25.0177 47.9794C26.736 47.9075 28.2717 46.8308 28.9276 45.235L29.4694 43.9179L40.9228 16.0737H37.3061Z"
              fill="white"
            />
          </mask>
        </defs>

        <path
          d="M16.877 19.0494C18.819 19.0494 20.401 20.085 21.2139 21.8915L21.2782 22.0329L24.5398 20.9253L24.4704 20.7583C23.2074 17.6823 20.2981 15.7704 16.877 15.7704C14.4719 15.7704 12.5169 16.5414 10.9015 18.1243C9.29635 19.697 8.48353 21.6757 8.48353 24.0064C8.48353 26.3166 9.29635 28.285 10.9015 29.8577C12.5169 31.4407 14.4719 32.2116 16.877 32.2116C20.2981 32.2116 23.2074 30.2997 24.4704 27.2263L24.5398 27.0593L21.273 25.9491L21.2113 26.0956C20.4833 27.8713 18.8628 28.9326 16.877 28.9326C15.5239 28.9326 14.3818 28.4598 13.4763 27.5295C12.5606 26.5864 12.0976 25.4018 12.0976 24.009C12.0976 22.6059 12.5503 21.4444 13.4763 20.4576C14.3792 19.5222 15.5239 19.0494 16.877 19.0494Z"
          className={colors.primary}
        />
        <rect
          x="0"
          y="0"
          width="48"
          height="48"
          mask={`url(#${id})`}
          className={colors.primary}
        />
        <circle
          cx="24"
          cy="24"
          r="23"
          strokeWidth="5"
          mask={`url(#${id})`}
          className={colors.secondary}
        />
      </svg>
      {/* A sibling rather than a wrapper keeps the SVG as the element that
          consumers lay out; sr-only is absolutely positioned and takes no space. */}
      {hasLabel ? (
        <span role="status" className="sr-only">
          {announced ? label : null}
        </span>
      ) : null}
    </>
  )
}

export default Spinner
