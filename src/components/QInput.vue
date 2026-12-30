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
.qfx-input[type='search'] {
  padding-inline-start: 2.6rem;
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2372887c%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2210.5%22%20cy%3D%2210.5%22%20r%3D%226.5%22%2F%3E%3Cpath%20d%3D%22m16%2016%204%204%22%2F%3E%3C%2Fsvg%3E');
  background-position: left 0.875rem center;
  background-repeat: no-repeat;
  background-size: 1.05rem;
}
.qfx-input:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--qfx-color-focus) 14%, transparent);
  outline-offset: 1px;
}
</style>
