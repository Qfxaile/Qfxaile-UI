<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'button' | 'submit' | 'reset'
  variant?: 'default' | 'primary' | 'text'
  disabled?: boolean
  busy?: boolean
}>(), { type: 'button', variant: 'default' })
</script>

<template>
  <button
    class="qfx-control qfx-button"
    :type="type"
    :data-variant="variant"
    :disabled="disabled || busy"
    :aria-busy="busy || undefined"
  >
    <slot />
  </button>
</template>
