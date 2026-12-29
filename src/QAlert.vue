<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
  urgent?: boolean
}>(), { tone: 'neutral' })
</script>

<template>
  <div class="qfx-alert" :data-tone="tone" :role="urgent ? 'alert' : 'status'"><slot /></div>
</template>
