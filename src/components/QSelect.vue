<script setup lang="ts">
defineProps<{
  /** 校验失败时标记字段无效，错误说明通过 aria-describedby 关联。 */
  invalid?: boolean
}>()

/** 单选值为字符串。option 和 optgroup 通过默认插槽提供。 */
const value = defineModel<string>()
</script>

<template>
  <select v-model="value" class="qfx-control qfx-select" :aria-invalid="invalid || undefined">
    <slot />
  </select>
</template>

<style>
.qfx-select {
  width: 100%;
  min-width: 0;
  background: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
}
.qfx-select:enabled:hover,
.qfx-select:focus {
  border-color: var(--qfx-color-focus);
}
.qfx-select:disabled {
  background: var(--qfx-color-subtle);
}
.qfx-select[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
  background: var(--qfx-tone-danger-bg);
  outline-color: var(--qfx-tone-danger-text);
}
</style>
