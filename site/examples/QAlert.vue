<script lang="ts">
export const title = '提示'
export const description = '用于显示操作结果。紧急消息可以设置 urgent。'
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QAlert, QButton } from '../../src'
const urgent = ref(false)
</script>

<template>
  <QAlert :urgent="urgent" :tone="urgent ? 'danger' : 'success'">
    {{ urgent ? '保存失败，请重试。' : '设置已保存。' }}
  </QAlert>
  <QButton @click="urgent = !urgent">切换提示</QButton>
</template>
