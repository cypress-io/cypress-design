import Tooltip from '@cypress-design/react-tooltip'

// Hover waits 500ms before opening and 200ms before closing.
// Keyboard focus still opens it straight away.
export default function Delay() {
  return (
    <Tooltip
      delay={{ open: 500, close: 200 }}
      tabIndex={0}
      className="inline-block py-2"
      popper="Extra information"
    >
      <span>Hover me / delayed</span>
    </Tooltip>
  )
}
