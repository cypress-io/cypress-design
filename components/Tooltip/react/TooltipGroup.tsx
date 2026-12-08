import * as React from 'react'
import { FloatingDelayGroup } from '@floating-ui/react'
import type { TooltipDelay } from './Tooltip'

export interface TooltipGroupProps {
  children?: React.ReactNode
  /**
   * Milliseconds to wait before opening and closing on hover, for tooltips in
   * the group without their own `delay`. Once one tooltip is open, the next
   * opens at once.
   */
  delay?: TooltipDelay
  /**
   * How long, in milliseconds, the group keeps opening tooltips at once after
   * the last one closes.
   */
  timeoutMs?: number
}

export const TooltipGroupContext = React.createContext(false)

const TooltipGroup: React.FC<TooltipGroupProps> = ({
  children,
  delay = 0,
  timeoutMs = 0,
}) => (
  <TooltipGroupContext.Provider value>
    <FloatingDelayGroup delay={delay} timeoutMs={timeoutMs}>
      {children}
    </FloatingDelayGroup>
  </TooltipGroupContext.Provider>
)

export default TooltipGroup
