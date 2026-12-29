<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
  invalid?: boolean
}>(), { type: 'text' })

const value = defineModel<string>()
</script>

<template>
  <input v-model="value" class="qfx-control qfx-input" :type="type" :aria-invalid="invalid || undefined">
</template>
