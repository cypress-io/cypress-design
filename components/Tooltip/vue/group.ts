import type { InjectionKey, Ref } from 'vue'
import type { TooltipDelay } from './types'

export interface TooltipGroupContext {
  delay: Ref<TooltipDelay>
  timeoutMs: Ref<number>
  /**
   * The tooltip that last opened in the group. While set, other tooltips in
   * the group open without waiting for the open delay.
   */
  currentId: Ref<symbol | null>
}

export const TooltipGroupKey: InjectionKey<TooltipGroupContext> =
  Symbol('TooltipGroup')
