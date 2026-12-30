<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 原生按钮类型，默认为 button，避免意外提交表单。 */
    type?: 'button' | 'submit' | 'reset'
    /** 外观变体，默认为 default。 */
    variant?: 'default' | 'primary' | 'text' | 'danger' | 'danger-text'
    /** 紧凑布局使用 small，默认为 default。 */
    size?: 'default' | 'small'
    /** 禁用按钮及其原生交互。 */
    disabled?: boolean
    /** 处理操作期间禁用按钮并标记忙碌状态，避免重复提交。 */
    busy?: boolean
  }>(),
  { type: 'button', variant: 'default', size: 'default' },
)
</script>

<template>
  <button
    class="qfx-control qfx-button"
    :type="type"
    :data-variant="variant"
    :data-size="size"
    :disabled="disabled || busy"
    :aria-busy="busy || undefined"
  >
    <slot />
  </button>
</template>

<style>
.qfx-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--qfx-color-surface);
  box-shadow: var(--qfx-shadow-control);
  font-weight: 650;
  cursor: pointer;
}

.qfx-button:enabled:hover {
  background: var(--qfx-color-hover);
}

.qfx-button:enabled:active {
  box-shadow: none;
}

.qfx-button[data-variant='primary'] {
  color: var(--qfx-color-on-primary);
  background: var(--qfx-color-primary);
  border-color: transparent;
}

.qfx-button[data-variant='primary']:enabled:hover {
  background: var(--qfx-color-primary-hover);
}

.qfx-button[data-variant='text'] {
  color: var(--qfx-color-primary);
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}

.qfx-button[aria-busy='true'] {
  opacity: 0.85;
  cursor: wait;
}

.qfx-button[aria-busy='true']::before {
  content: '';
  box-sizing: border-box;
  flex: none;
  width: 0.875em;
  height: 0.875em;
  border: 2px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: qfx-busy-spin 750ms linear infinite;
}

.qfx-button[data-size='small'] {
  min-height: 2.25rem;
  padding: 0.4rem 0.65rem;
  font-size: 0.875em;
}
.qfx-button[data-variant='danger'] {
  background: var(--qfx-tone-danger-text);
  color: var(--qfx-color-on-primary);
  border-color: transparent;
}
.qfx-button[data-variant='danger']:enabled:hover {
  background: color-mix(in srgb, var(--qfx-tone-danger-text) 85%, black);
}
.qfx-button[data-variant='danger-text'] {
  color: var(--qfx-tone-danger-text);
  border-color: var(--qfx-tone-danger-text);
}
.qfx-button[data-variant='danger-text']:enabled:hover {
  background: var(--qfx-tone-danger-bg);
}

@keyframes qfx-busy-spin {
  to {
    transform: rotate(1turn);
  }
}

@media (prefers-reduced-motion: reduce) {
  .qfx-button[aria-busy='true']::before {
    animation: none;
  }
}
</style>
