<script setup lang="ts">
/** 布尔值表示选中状态。标签由使用方通过 label 关联，name 和 value 参与原生表单提交。 */
const checked = defineModel<boolean>()
</script>

<template>
  <input v-model="checked" class="qfx-checkbox" type="checkbox" />
</template>

<style>
.qfx-checkbox {
  box-sizing: border-box;
  flex: none;
  width: 1rem;
  height: 1rem;
  margin: 0;
  accent-color: var(--qfx-color-primary);
  vertical-align: middle;
  cursor: pointer;
}
.qfx-checkbox:focus-visible {
  outline: 2px solid var(--qfx-color-focus);
  outline-offset: 2px;
}
.qfx-checkbox:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
