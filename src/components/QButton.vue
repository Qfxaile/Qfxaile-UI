<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 原生按钮类型，默认为 button，避免意外提交表单。 */
    type?: 'button' | 'submit' | 'reset'
    /** 外观变体，默认为 default。 */
    variant?: 'default' | 'primary' | 'text'
    /** 禁用按钮及其原生交互。 */
    disabled?: boolean
    /** 处理操作期间禁用按钮并标记忙碌状态，避免重复提交。 */
    busy?: boolean
  }>(),
  { type: 'button', variant: 'default' },
)
</script>

<template>
  <button
    class="qfx-control qfx-button"
    :type="type"
    :data-variant="variant"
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
