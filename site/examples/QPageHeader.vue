<script lang="ts">
export const title = '页头'
export const description = '通过 title 和 description 说明页面用途，actions 插槽可放置页面操作。'
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QAlert, QButton, QPageHeader } from '../../src'
const headerAction = ref(false)
</script>

<template>
  <div class="wide">
    <QPageHeader title="项目列表" description="查看并管理你的项目。">
      <template #actions
        ><QButton variant="primary" @click="headerAction = !headerAction"
          >新建项目</QButton
        ></template
      >
    </QPageHeader>
    <QAlert v-if="headerAction" tone="success">已触发新建操作。</QAlert>
  </div>
</template>
