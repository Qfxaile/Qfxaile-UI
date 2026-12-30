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
  resize: vertical;
  background: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
}
.qfx-textarea:enabled:hover,
.qfx-textarea:focus {
  border-color: var(--qfx-color-focus);
}
.qfx-textarea:disabled {
  background: var(--qfx-color-subtle);
}
.qfx-textarea[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
  background: var(--qfx-tone-danger-bg);
  outline-color: var(--qfx-tone-danger-text);
}
</style>
