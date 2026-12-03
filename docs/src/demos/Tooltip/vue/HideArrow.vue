<script setup lang="ts">
import Tooltip from '@cypress-design/vue-tooltip'
</script>

<template>
  <!-- Without the arrow, a smaller offset keeps the tooltip close to its trigger. -->
  <Tooltip hideArrow :offsetOptions="8" tabIndex="0" class="inline-block py-2">
    <span>Focus me / no arrow</span>
    <template #popper>Extra information</template>
  </Tooltip>
</template>
