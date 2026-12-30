<script lang="ts">
export const title = '空状态'
export const description = '通过 title 和 description 描述状态，默认插槽可放置后续操作。'
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QButton, QEmptyState } from '../../src'
const empty = ref(true)
</script>

<template>
  <div class="wide">
    <QEmptyState v-if="empty" title="暂无记录" description="新建记录后会显示在这里。">
      <QButton @click="empty = false">新建记录</QButton>
    </QEmptyState>
    <QButton v-else @click="empty = true">恢复空状态</QButton>
  </div>
</template>
