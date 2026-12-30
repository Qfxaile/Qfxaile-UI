<script setup lang="ts">
defineProps<{
  /** 校验失败时标记字段无效，错误说明通过 aria-describedby 关联。 */
  invalid?: boolean
}>()

/** 多行文本以字符串双向绑定，原生 rows、maxlength 和 required 直接传递。 */
const value = defineModel<string>()
</script>

<template>
  <textarea v-model="value" class="qfx-control qfx-textarea" :aria-invalid="invalid || undefined" />
</template>

<style>
.qfx-textarea {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 7rem;
  padding: 0.875rem 2.5rem 0.875rem 1rem;
  line-height: 1.75;
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2372887c%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m16%203%205%205-12%2012H4v-5Z%22%2F%3E%3Cpath%20d%3D%22m14%205%205%205%22%2F%3E%3C%2Fsvg%3E');
  background-position: right 0.875rem top 0.9rem;
  background-repeat: no-repeat;
  background-size: 1rem;
  resize: vertical;
  background-color: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
}
.qfx-textarea:enabled:hover,
.qfx-textarea:focus {
  border-color: var(--qfx-color-focus);
}
.qfx-textarea:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--qfx-color-focus) 14%, transparent);
  outline-offset: 1px;
}
.qfx-textarea::placeholder {
  color: var(--qfx-color-muted);
  opacity: 0.75;
}
.qfx-textarea:disabled {
  background-color: var(--qfx-color-subtle);
}
.qfx-textarea[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
  background-color: var(--qfx-tone-danger-bg);
  outline-color: var(--qfx-tone-danger-text);
}
</style>
