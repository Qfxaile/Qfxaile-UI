<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 标签的语义色，默认为 neutral。 */
    tone?: 'neutral' | 'success' | 'warning' | 'danger'
  }>(),
  { tone: 'neutral' },
)
</script>

<template>
  <span class="qfx-badge" :data-tone="tone"><slot /></span>
</template>
