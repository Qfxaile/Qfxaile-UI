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

<style>
.qfx-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  color: var(--qfx-color-text);
}

.qfx-page-header h1 {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.125rem);
  font-weight: 750;
  letter-spacing: -0.025em;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.qfx-page-header p {
  max-width: 64ch;
  margin: 0.45rem 0 0;
  color: var(--qfx-color-muted);
  font-size: 0.9375em;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
</style>
