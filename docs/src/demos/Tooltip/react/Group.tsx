import Tooltip, { TooltipGroup } from '@cypress-design/react-tooltip'

// Only one tooltip is open at a time. After the first waits 500ms, moving to
// a neighbor opens it straight away.
export default function Group() {
  return (
    <TooltipGroup delay={{ open: 500, close: 100 }}>
      <div className="flex gap-4">
        {['Edit', 'Duplicate', 'Delete'].map((label) => (
          <Tooltip
            key={label}
            tabIndex={0}
            placement="top"
            className="inline-block py-2"
            popper={label}
          >
            <span>{label}</span>
          </Tooltip>
        ))}
      </div>
    </TooltipGroup>
  )
}
