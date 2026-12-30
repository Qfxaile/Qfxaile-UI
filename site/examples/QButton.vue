<script lang="ts">
export const title = '按钮'
export const description = '用于操作和表单提交。支持 type、variant、disabled 和 busy。'
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QButton } from '../../src'
const count = ref(0)
</script>

<template>
  <QButton variant="primary" @click="count++">点击计数</QButton>
  <QButton @click="count = 0">重置</QButton>
  <QButton busy>处理中</QButton>
  <output aria-live="polite">{{ count }} 次</output>
</template>
