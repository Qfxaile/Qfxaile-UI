<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 输入字段的原生类型，默认为 text。 */
    type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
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
    v-model="value"
    class="qfx-control qfx-input"
    :type="type"
    :aria-invalid="invalid || undefined"
  />
</template>
