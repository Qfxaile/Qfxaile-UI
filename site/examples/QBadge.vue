<script lang="ts">
export const title = '状态标签'
export const description = '用 tone 区分中性、成功、提醒和失败等状态。'
</script>

<script setup lang="ts">
import { QBadge } from '../../src'
</script>

<template>
  <QBadge>草稿</QBadge>
  <QBadge tone="success">已完成</QBadge>
  <QBadge tone="warning">待处理</QBadge>
  <QBadge tone="danger">失败</QBadge>
</template>
