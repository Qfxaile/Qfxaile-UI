<script setup lang="ts">
defineProps<{
  /** 页面主标题，渲染为一级标题。 */
  title: string
  /** 解释页面用途的补充说明。 */
  description?: string
}>()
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
