<script lang="ts">
import { toneParameter, toneStyles, type ApiRow } from '../docs/guide'
export const title = '提示'
export const description = '向用户反馈操作结果或需要关注的信息。'
export const variants = [
  {
    id: 'neutral',
    title: '信息提示',
    description: '使用中性提示说明当前状态。默认使用 status 角色，以温和的方式播报更新。',
    text: '草稿仅对你可见。',
  },
  {
    id: 'success',
    title: '成功提示',
    description: '用 success 确认操作成功，例如内容已经保存。',
    text: '修改已保存。',
  },
  {
    id: 'warning',
    title: '警告提示',
    description: '用 warning 提醒用户在操作前检查可能受影响的内容。',
    text: '有尚未发布的修改。',
  },
  {
    id: 'danger',
    title: '失败提示',
    description: '用 danger 说明失败原因。需要立即播报的消息可设置 urgent，将角色切换为 alert。',
    text: '保存失败，请重试。',
  },
] as const
export const parameters: ApiRow[] = [
  toneParameter,
  ['urgent', 'boolean', 'false', '启用后使用 alert 角色，默认使用 status。'],
  ['默认插槽', 'slot', '—', '提示内容。'],
]
export const styles = [...toneStyles, 'radius-control']
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { QAlert } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode } from '../docs/guide'
const props = defineProps<{ variant: (typeof variants)[number]; preview?: boolean }>()
const urgent = ref(props.variant.id === 'danger')
const code = computed(() =>
  vueCode(
    'QAlert',
    `<QAlert tone="${props.variant.id}"${urgent.value ? ' urgent' : ''}>
  ${props.variant.text}
</QAlert>`,
  ),
)
</script>

<template>
  <DemoFrame :preview :code @reset="urgent = variant.id === 'danger'">
    <QAlert :tone="variant.id" :urgent>{{ variant.text }}</QAlert>
    <template #controls
      ><label><input type="checkbox" role="switch" v-model="urgent" />紧急播报</label
      ><code>role="{{ urgent ? 'alert' : 'status' }}"</code></template
    >
  </DemoFrame>
</template>
