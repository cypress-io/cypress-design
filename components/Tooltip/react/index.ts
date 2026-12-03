import type { ComponentProps } from 'react'
import type Tooltip from './Tooltip'
export { default } from './Tooltip'
export type { TooltipDelay } from './Tooltip'
export { default as TooltipGroup } from './TooltipGroup'
export type { TooltipGroupProps } from './TooltipGroup'
export type TooltipProps = ComponentProps<typeof Tooltip>
export { type Placement } from '@floating-ui/react'
