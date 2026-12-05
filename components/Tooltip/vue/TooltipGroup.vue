<script lang="ts" setup>
import { provide, ref, toRef } from 'vue'
import type { TooltipGroupProps } from './types'
import { TooltipGroupKey } from './group'

const props = withDefaults(defineProps<TooltipGroupProps>(), {
  delay: 0,
  timeoutMs: 0,
})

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
