<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '空状态'
export const description = '在列表为空时说明原因，并引导用户采取下一步操作。'
export const variants = [
  {
    id: 'basic',
    title: '基础空状态',
    description: '传入 title 简要说明列表为空的原因。',
    heading: '暂无记录',
  },
  {
    id: 'description',
    title: '带说明的空状态',
    description: '通过 description 向用户解释如何调整搜索条件。',
    heading: '未找到结果',
    hint: '请尝试其他关键词。',
  },
  {
    id: 'action',
    title: '带操作的空状态',
    description: '在默认插槽中提供下一步操作。点击添加收藏可切换到有内容的状态。',
    heading: '还没有收藏',
    hint: '收藏的项目会显示在这里。',
  },
]
export const parameters: ApiRow[] = [
  ['title', 'string', '必填', '空状态标题。'],
  ['description', 'string', '—', '补充说明。'],
  ['默认插槽', 'slot', '—', '后续操作或其他内容。'],
]
export const styles = ['radius-panel', 'color-border', 'color-subtle', 'color-text', 'color-muted']
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { QButton, QEmptyState } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode } from '../docs/guide'
const props = defineProps<{ variant: (typeof variants)[number]; preview?: boolean }>()
const empty = ref(true)
const action = props.variant.id === 'action'
const code = computed(() => {
  const attrs =
    `title="${props.variant.heading}"` +
    (props.variant.hint ? `\n  description="${props.variant.hint}"` : '')
  if (!action) return vueCode('QEmptyState', `<QEmptyState ${attrs} />`)
  return vueCode(
    'QEmptyState, QButton',
    `<QEmptyState v-if="empty" ${attrs}>
  <QButton @click="empty = false">添加收藏</QButton>
</QEmptyState>
<p v-else>已收藏一个项目。</p>`,
    'const empty = ref(true)',
  )
})
</script>

<template>
  <DemoFrame :preview :code @reset="empty = true">
    <QEmptyState v-if="empty" :title="variant.heading" :description="variant.hint">
      <QButton v-if="action" @click="empty = false">添加收藏</QButton>
    </QEmptyState>
    <p v-else role="status">已收藏一个项目。</p>
    <template #controls
      ><label><input type="checkbox" role="switch" v-model="empty" />显示空状态</label></template
    >
  </DemoFrame>
</template>
