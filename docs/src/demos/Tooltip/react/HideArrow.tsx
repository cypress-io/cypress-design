import Tooltip from '@cypress-design/react-tooltip'

// Without the arrow, a smaller offset keeps the tooltip close to its trigger.
export default function HideArrow() {
  return (
    <Tooltip
      hideArrow
      offsetOptions={8}
      tabIndex={0}
      className="inline-block py-2"
      popper="Extra information"
    >
      <span>Focus me / no arrow</span>
    </Tooltip>
  )
}
