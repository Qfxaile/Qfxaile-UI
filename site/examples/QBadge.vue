<script lang="ts">
import { toneParameter, toneStyles, type ApiRow } from '../docs/guide'
export const title = '状态标签'
export const description = '用简短的文字与语义色标记状态。'
export const variants = [
  {
    id: 'neutral',
    title: '中性标签',
    description: '默认的中性色适合草稿或未开始的任务。',
    text: '草稿',
  },
  {
    id: 'success',
    title: '成功标签',
    description: '用 success 标记已发布、已完成等成功状态。',
    text: '已发布',
  },
  {
    id: 'warning',
    title: '提醒标签',
    description: '用 warning 标识仍需处理的事项，例如待审核的内容。',
    text: '待审核',
  },
  {
    id: 'danger',
    title: '危险标签',
    description: '用 danger 标记操作失败等异常状态，并在标签中写明结果。',
    text: '发布失败',
  },
] as const
export const parameters: ApiRow[] = [toneParameter, ['默认插槽', 'slot', '—', '标签文字。']]
export const styles = toneStyles
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QBadge, QInput } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode } from '../docs/guide'
const props = defineProps<{ variant: (typeof variants)[number]; preview?: boolean }>()
const text = ref<string>(props.variant.text)
const code = vueCode(
  'QBadge',
  `<QBadge tone="${props.variant.id}">{{ status }}</QBadge>`,
  `const status = ref('${props.variant.text}')`,
)
</script>

<template>
  <DemoFrame :preview :code @reset="text = variant.text">
    <QBadge :tone="variant.id">{{ text }}</QBadge>
    <template #controls
      ><label>标签文字<QInput v-model="text" maxlength="16" /></label
    ></template>
  </DemoFrame>
</template>
