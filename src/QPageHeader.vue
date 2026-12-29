<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <header class="qfx-page-header">
    <div>
      <h1>{{ title }}</h1>
      <p v-if="description">{{ description }}</p>
    </div>
    <slot name="actions" />
  </header>
</template>
