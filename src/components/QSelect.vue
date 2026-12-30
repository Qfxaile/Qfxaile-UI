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
  min-height: 2.875rem;
  appearance: none;
  padding-inline: 0.875rem 2.75rem;
  background: var(--qfx-color-surface)
    url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2372887c%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m7%2010%205%205%205-5%22%2F%3E%3C%2Fsvg%3E')
    no-repeat right 0.875rem center / 1.125rem;
  box-shadow: var(--qfx-shadow-control);
  cursor: pointer;
  text-overflow: ellipsis;
}
.qfx-select:enabled:hover {
  border-color: var(--qfx-color-focus);
}
.qfx-select:focus-visible {
  border-color: var(--qfx-color-focus);
  outline: 3px solid color-mix(in srgb, var(--qfx-color-focus) 14%, transparent);
  outline-offset: 1px;
}
.qfx-select:disabled {
  background-color: var(--qfx-color-subtle);
  cursor: not-allowed;
}
.qfx-select[aria-invalid='true'] {
  border-color: var(--qfx-tone-danger-text);
}

/* 使用浏览器的可定制原生选择器，键盘、读屏和表单行为由原生控件承担。 */
@supports (appearance: base-select) {
  .qfx-select,
  .qfx-select::picker(select) {
    appearance: base-select;
  }
  .qfx-select {
    align-items: center;
    justify-content: space-between;
    background-image: none;
    padding-inline-end: 0.875rem;
  }
  .qfx-select::picker-icon {
    content: '';
    width: 1.125rem;
    height: 1.125rem;
    margin-inline-start: auto;
    flex: none;
    background: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2372887c%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m7%2010%205%205%205-5%22%2F%3E%3C%2Fsvg%3E')
      center / contain no-repeat;
    transition: rotate 160ms ease;
  }
  .qfx-select:open::picker-icon {
    rotate: 180deg;
  }
  .qfx-select::picker(select) {
    margin-block: 0.375rem;
    padding: 0.375rem;
    max-height: 18rem;
    overflow: auto;
    border: 1px solid var(--qfx-color-border);
    border-radius: 0.75rem;
    background: var(--qfx-color-surface);
    color: var(--qfx-color-text);
    box-shadow:
      0 8px 28px rgb(18 41 30 / 13%),
      0 2px 5px rgb(18 41 30 / 5%);
  }
  .qfx-select option {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-height: 2.5rem;
    padding: 0.55rem 0.75rem;
    border-radius: 0.4rem;
    font-weight: 450;
    cursor: pointer;
  }
  .qfx-select option:checked {
    background: var(--qfx-color-hover);
    color: var(--qfx-color-primary);
    font-weight: 600;
  }
  .qfx-select option:is(:hover, :focus) {
    background: var(--qfx-color-hover);
    outline: none;
  }
  .qfx-select option:disabled {
    color: var(--qfx-color-muted);
    opacity: 0.55;
    cursor: not-allowed;
  }
  .qfx-select option::checkmark {
    order: 1;
    margin-inline-start: auto;
    color: var(--qfx-color-primary);
  }
  .qfx-select optgroup {
    padding: 0.375rem;
    font-size: 0.875em;
    color: var(--qfx-color-muted);
  }
}
@media (prefers-reduced-motion: reduce) {
  .qfx-select::picker-icon {
    transition: none;
  }
}
</style>
