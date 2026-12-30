<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '按钮'
export const description = '触发操作或提交表单，用外观区分操作层级。'
export const variants = [
  {
    id: 'primary',
    title: '主要按钮',
    description: '将 variant 设置为 primary 突出主要操作，例如保存修改。点击按钮可查看触发次数。',
  },
  {
    id: 'default',
    title: '默认按钮',
    description: '默认按钮适合次要操作，如取消或返回。原生类型默认为 button。',
  },
  {
    id: 'text',
    title: '文字按钮',
    description: '将 variant 设置为 text，让低优先级的操作融入正文或工具栏。',
  },
  { id: 'danger', title: '危险操作', description: '用于删除等危险操作。' },
  { id: 'danger-text', title: '次要危险操作', description: '以边框和文字标记危险操作。' },
  { id: 'small', title: '紧凑按钮', description: '在列表工具栏中使用较小尺寸。' },
  {
    id: 'busy',
    title: '加载中',
    description: '处理请求时设置 busy，同时显示加载指示、禁用点击并声明 aria-busy。',
  },
  {
    id: 'disabled',
    title: '禁用按钮',
    description: '操作条件尚未满足时设置 disabled。关闭禁用开关可以重新点击按钮。',
  },
]
export const parameters: ApiRow[] = [
  ['variant', 'string', 'default', '可选 default、primary、text、danger、danger-text。'],
  ['size', 'string', 'default', '可选 default、small。'],
  ['type', 'string', 'button', '可选 button、submit、reset。'],
  ['busy', 'boolean', 'false', '处理期间禁止重复提交。'],
  ['disabled', 'boolean', 'false', '禁用原生按钮。'],
  ['@click', 'MouseEvent', '—', '按钮激活时触发。'],
  ['默认插槽', 'slot', '—', '按钮内容。'],
]
export const styles = [
  'control-height',
  'radius-control',
  'color-primary',
  'color-primary-hover',
  'color-on-primary',
  'color-hover',
  'shadow-control',
]
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { QButton } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode, type ExampleProps } from '../docs/guide'
const props = defineProps<ExampleProps>()
const id = props.variant.id
const appearance =
  id === 'default' || id === 'text' || id === 'danger' || id === 'danger-text' ? id : 'primary'
const busy = ref(id === 'busy')
const disabled = ref(id === 'disabled')
const count = ref(0)
const label = computed(() =>
  busy.value
    ? '保存中'
    : appearance === 'text'
      ? '查看详情'
      : appearance === 'default'
        ? '取消'
        : '保存修改',
)
const code = computed(() => {
  const attrs = [
    appearance !== 'default' && `variant="${appearance}"`,
    id === 'small' && 'size="small"',
    busy.value && 'busy',
    disabled.value && 'disabled',
    '@click="count++"',
  ]
    .filter(Boolean)
    .join(' ')
  return vueCode(
    'QButton',
    `<QButton ${attrs}>${label.value}</QButton>
<output>已点击 {{ count }} 次</output>`,
    'const count = ref(0)',
  )
})
function reset() {
  count.value = 0
  busy.value = id === 'busy'
  disabled.value = id === 'disabled'
}
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <div class="sample-row">
      <QButton
        :variant="appearance"
        :size="id === 'small' ? 'small' : 'default'"
        :busy
        :disabled
        @click="count++"
        >{{ label }}</QButton
      >
      <output v-if="!preview">已点击 {{ count }} 次</output>
    </div>
    <template #controls>
      <label><input type="checkbox" role="switch" v-model="busy" />加载中</label>
      <label><input type="checkbox" role="switch" v-model="disabled" />禁用</label>
    </template>
  </DemoFrame>
</template>
