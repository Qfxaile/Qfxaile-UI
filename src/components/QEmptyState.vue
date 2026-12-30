<script setup lang="ts">
defineProps<{
  /** 简短说明当前为空的内容。 */
  title: string
  /** 补充原因或说明用户可以执行的下一步。 */
  description?: string
}>()
</script>

<template>
  <div class="qfx-empty">
    <div class="qfx-empty__body">
      <span class="qfx-empty__icon" aria-hidden="true"></span>
      <strong class="qfx-empty__title">{{ title }}</strong>
      <p v-if="description" class="qfx-empty__description">{{ description }}</p>
    </div>
    <slot />
  </div>
</template>

<style>
.qfx-empty {
  border: 1px dashed var(--qfx-color-border);
  border-radius: var(--qfx-radius-panel);
  padding: 1.75rem 1rem;
  background: var(--qfx-color-subtle);
  text-align: center;
  color: var(--qfx-color-muted);
}

.qfx-empty__icon {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  margin: 0 auto 0.75rem;
  border: 1px solid var(--qfx-color-border);
  border-radius: var(--qfx-radius-control);
  background: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
  color: var(--qfx-color-primary);
}

.qfx-empty__icon::before {
  content: '';
  width: 0.875rem;
  height: 0.625rem;
  border: 1.5px solid currentColor;
  border-block-start-width: 0.25rem;
  border-radius: 0.2rem;
}

.qfx-empty__title {
  display: block;
  color: var(--qfx-color-text);
  font-size: 1.0625em;
  font-weight: 700;
}

.qfx-empty__description {
  margin: 0.25rem 0 0;
  font-size: 0.9375em;
}

.qfx-empty__body {
  margin-block-end: 0.875rem;
}

.qfx-empty__body:last-child {
  margin-block-end: 0;
}
</style>
