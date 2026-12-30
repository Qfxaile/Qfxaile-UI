<script setup lang="ts">
defineProps<{
  /** 部分选中的视觉与可访问状态，适用于分组选项。 */
  indeterminate?: boolean
}>()

/** 布尔值表示选中状态。标签由使用方通过 label 关联，name 和 value 参与原生表单提交。 */
const checked = defineModel<boolean>()
</script>

<template>
  <input v-model="checked" class="qfx-checkbox" type="checkbox" :indeterminate="indeterminate" />
</template>

<style>
.qfx-checkbox {
  appearance: none;
  box-sizing: border-box;
  display: inline-block;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;
  border: 1.5px solid var(--qfx-color-border);
  border-radius: 0.35rem;
  background: var(--qfx-color-surface) center / 0.9rem no-repeat;
  box-shadow: var(--qfx-shadow-control);
  vertical-align: -0.175em;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}
.qfx-checkbox:enabled:hover {
  border-color: var(--qfx-color-primary);
}
.qfx-checkbox:checked,
.qfx-checkbox:indeterminate {
  background-color: var(--qfx-color-primary);
  border-color: var(--qfx-color-primary);
}
.qfx-checkbox:checked {
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2012%204%204%2010-10%22%2F%3E%3C%2Fsvg%3E');
}
.qfx-checkbox:indeterminate {
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%2012h12%22%2F%3E%3C%2Fsvg%3E');
}
.qfx-checkbox:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--qfx-color-focus) 18%, transparent);
  outline-offset: 2px;
}
.qfx-checkbox:disabled {
  cursor: not-allowed;
  opacity: 0.45;
  box-shadow: none;
}
@media (forced-colors: active) {
  .qfx-checkbox {
    appearance: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .qfx-checkbox {
    transition: none;
  }
}
</style>
