export type TooltipDelay = number | { open?: number; close?: number }

export interface TooltipGroupProps {
  /**
   * Milliseconds to wait before opening and closing on hover, for tooltips
   * in the group without their own `delay`. Once one tooltip is open, the
   * next opens at once.
   */
  delay?: TooltipDelay
  /**
   * How long, in milliseconds, the group keeps opening tooltips at once
   * after the last one closes.
   */
  timeoutMs?: number
}
