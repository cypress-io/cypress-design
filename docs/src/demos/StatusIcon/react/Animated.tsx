import StatusIcon from '@cypress-design/react-statusicon'

// `running` and `failing` animate at every size, and stop for users who
// prefer reduced motion. At 4 the dot pulses; at every other size the arc spins.
const sizes = ['4', '8', '12', '16', '24'] as const
const statuses = ['running', 'failing'] as const

export default function Animated() {
  return (
    <div className="flex flex-col gap-4">
      {statuses.map((status) => (
        <div key={status} className="flex items-center gap-4">
          <span className="w-16">{status}</span>
          {sizes.map((size) => (
            <StatusIcon
              key={size}
              status={status}
              size={size}
              variant="outline"
            />
          ))}
        </div>
      ))}
    </div>
  )
}
