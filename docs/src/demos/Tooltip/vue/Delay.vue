<script setup lang="ts">
import Tooltip from '@cypress-design/vue-tooltip'
</script>

<template>
  <!-- Hover waits 500ms before opening and 200ms before closing.
       Keyboard focus still opens it straight away. -->
  <Tooltip
    :delay="{ open: 500, close: 200 }"
    tabIndex="0"
    class="inline-block py-2"
  >
    <span>Hover me / delayed</span>
    <template #popper>Extra information</template>
  </Tooltip>
</template>
