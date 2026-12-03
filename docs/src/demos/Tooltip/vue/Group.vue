<script setup lang="ts">
import Tooltip, { TooltipGroup } from '@cypress-design/vue-tooltip'
</script>

<template>
  <!-- Only one tooltip is open at a time. After the first waits 500ms,
       moving to a neighbor opens it straight away. -->
  <TooltipGroup :delay="{ open: 500, close: 100 }">
    <div class="flex gap-4">
      <Tooltip
        v-for="label in ['Edit', 'Duplicate', 'Delete']"
        :key="label"
        tabIndex="0"
        placement="top"
        class="inline-block py-2"
      >
        <span>{{ label }}</span>
        <template #popper>{{ label }}</template>
      </Tooltip>
    </div>
  </TooltipGroup>
</template>
