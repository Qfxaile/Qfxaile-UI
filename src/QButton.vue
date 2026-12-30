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
