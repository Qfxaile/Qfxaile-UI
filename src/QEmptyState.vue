<script setup lang="ts">
defineProps<{
  /** 简短说明当前为空的内容。 */
  title: string
  /** 补充原因或说明用户可以执行的下一步。 */
  description?: string
}>()
</script>

<template>
  <div class="qfx-empty">
    <strong>{{ title }}</strong>
    <p v-if="description">{{ description }}</p>
    <slot />
  </div>
</template>
