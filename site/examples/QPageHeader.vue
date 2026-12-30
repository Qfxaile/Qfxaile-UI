<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '页头'
export const description = '展示页面标题、说明和常用操作。'
export const variants = [
  {
    id: 'basic',
    title: '基础页头',
    description: '设置 title 提供页面主标题，组件会将它渲染为一级标题。',
  },
  {
    id: 'description',
    title: '带说明的页头',
    description: '使用 description 在标题下说明当前页面的功能。',
  },
  {
    id: 'actions',
    title: '带操作的页头',
    description: '通过 actions 插槽放入主要操作。空间不足时，操作区会自动换行。',
  },
]
export const parameters: ApiRow[] = [
  ['title', 'string', '必填', '页面主标题。'],
  ['description', 'string', '—', '标题下方的补充说明。'],
  ['#actions', 'slot', '—', '页头操作区。'],
]
export const styles = ['color-text', 'color-muted']
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QButton, QInput, QPageHeader } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode, type ExampleProps } from '../docs/guide'
const props = defineProps<ExampleProps>()
const heading = ref('我的项目')
const created = ref(false)
function reset() {
  heading.value = '我的项目'
  created.value = false
}
const action = props.variant.id === 'actions'
const hint = props.variant.id === 'basic' ? undefined : '管理当前工作区的项目。'
const attrs = ':title="heading"' + (hint ? `\n  description="${hint}"` : '')
const code = vueCode(
  action ? 'QPageHeader, QButton' : 'QPageHeader',
  action
    ? `<QPageHeader ${attrs}>
  <template #actions>
    <QButton variant="primary" @click="created = true">新建项目</QButton>
  </template>
</QPageHeader>
<p v-if="created">已新建项目。</p>`
    : `<QPageHeader ${attrs} />`,
  "const heading = ref('我的项目')" + (action ? '\nconst created = ref(false)' : ''),
)
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <div class="page-sample">
      <QPageHeader :title="heading" :description="hint">
        <template v-if="action" #actions
          ><QButton variant="primary" @click="created = true">新建项目</QButton></template
        >
      </QPageHeader>
      <p v-if="created" role="status">已新建项目。</p>
    </div>
    <template #controls
      ><label>标题<QInput v-model="heading" maxlength="24" /></label
    ></template>
  </DemoFrame>
</template>
