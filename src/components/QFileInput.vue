<script setup lang="ts">
defineProps<{
  /** 校验失败时标记字段无效，错误说明通过 aria-describedby 关联。 */
  invalid?: boolean
}>()
</script>

<template>
  <input class="qfx-control qfx-file-input" type="file" :aria-invalid="invalid || undefined" />
</template>

<style>
.qfx-file-input {
  width: 100%;
  min-width: 0;
  background: var(--qfx-color-surface);
}
.qfx-file-input::file-selector-button {
  margin-inline-end: 0.75rem;
  border: 1px solid var(--qfx-color-border);
  border-radius: 0.25rem;
  padding: 0.25rem 0.5rem;
  background: var(--qfx-color-subtle);
  color: var(--qfx-color-text);
  font: inherit;
}
.qfx-file-input[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
}
</style>
