<script lang="ts" setup>
import { provide, ref, toRef } from 'vue'
import type { TooltipDelay } from './types'
import { TooltipGroupKey } from './group'

const props = withDefaults(
  defineProps<{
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
  }>(),
  {
    delay: 0,
    timeoutMs: 0,
  },
)

provide(TooltipGroupKey, {
  delay: toRef(props, 'delay'),
  timeoutMs: toRef(props, 'timeoutMs'),
  currentId: ref(null),
})
</script>

<template>
  <!-- @slot tooltips that share an open state -->
  <slot />
</template>
