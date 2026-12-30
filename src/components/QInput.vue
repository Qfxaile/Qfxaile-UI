<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 输入字段的原生类型，默认为 text。 */
    type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date'
    /** 标记输入无效并向辅助技术暴露该状态。 */
    invalid?: boolean
  }>(),
  { type: 'text' },
)

/** 双向绑定输入内容，更新值始终为字符串。 */
const value = defineModel<string>()
</script>

<template>
  <input
    :value="value"
    @input="value = ($event.target as HTMLInputElement).value"
    class="qfx-control qfx-input"
    :type="type"
    :aria-invalid="invalid || undefined"
  />
</template>

<style>
.qfx-input {
  width: 100%;
  background: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
}

.qfx-input::placeholder {
  color: var(--qfx-color-muted);
  opacity: 1;
}

.qfx-input:enabled:hover,
.qfx-input:focus {
  border-color: var(--qfx-color-focus);
}

.qfx-input:disabled {
  background: var(--qfx-color-subtle);
}

.qfx-input[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
  background: var(--qfx-tone-danger-bg);
  outline-color: var(--qfx-tone-danger-text);
}
</style>
