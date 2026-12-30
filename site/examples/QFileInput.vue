<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '文件选择'
export const description =
  '通过原生 change 事件读取 files，使用 accept 限定选择提示，重置按钮清空已选文件。'
export const variants = [
  {
    id: 'basic',
    title: '基础文件选择',
    description: '通过原生 change 事件读取 files，使用 accept 限定选择提示，重置按钮清空已选文件。',
  },
  { id: 'disabled', title: '禁用状态', description: '禁用后无法交互，表单提交时跳过该字段。' },
  { id: 'required', title: '必填校验', description: '留空提交可查看原生必填校验，填写后再提交。' },
]
export const parameters: ApiRow[] = [
  ['@change', 'Event', '—', '通过事件目标的 files 读取文件。'],
  ['required', 'boolean', 'false', '参与原生表单必填校验。'],
  ['disabled', 'boolean', 'false', '禁用字段，提交时跳过。'],
  ['hint', 'string', '—', '文件类型和大小约束的说明文案。'],
  ['name', 'string', '—', '原生表单字段名。'],
  ['invalid', 'boolean', 'false', '设置错误样式与 aria-invalid。'],
]
export const styles = ['color-primary', 'color-border', 'color-surface', 'color-focus']
</script>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { QFileInput, QButton, QCheckbox } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode, type ExampleProps } from '../docs/guide'
const props = defineProps<ExampleProps>()
const id = useId()
const value = ref<string>('')
const fileName = ref('')
const required = ref(props.variant.id === 'required')
const disabled = ref(props.variant.id === 'disabled')
const invalid = ref(false)
const submitted = ref('')

/** 重置时同步示例状态，让原生表单与双向绑定保持一致。 */
function reset() {
  value.value = ''
  fileName.value = ''
  submitted.value = ''
  invalid.value = false
}
function submit(event: Event) {
  const fields = new FormData(event.target as HTMLFormElement)
  submitted.value =
    Array.from(
      fields,
      ([key, data]) => key + '=' + (typeof data === 'string' ? data : data.name),
    ).join('，') || '字段未提交'
}
const code = computed(() => {
  const attrs = [
    required.value && 'required',
    disabled.value && 'disabled',
    invalid.value && 'invalid',
  ]
    .filter(Boolean)
    .join(' ')
  return vueCode(
    'QFileInput',
    `<label for="photo">成品照片</label>
<QFileInput id="photo" name="photo" accept="image/png,image/jpeg" hint="支持 PNG、JPEG 图片" ${attrs} @change="choose" />`,
    'function choose(event: Event) {\n  const file = (event.target as HTMLInputElement).files?.[0]\n  console.log(file?.name)\n}',
  )
})
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <form class="field" @submit.prevent="submit" @reset="reset">
      <label :for="id">成品照片</label>
      <QFileInput
        :id="id"
        name="photo"
        accept="image/png,image/jpeg"
        hint="支持 PNG、JPEG 图片"
        :required
        :disabled
        :invalid
        @change="fileName = ($event.target as HTMLInputElement).files?.[0]?.name ?? ''"
      />
      <output v-if="fileName">{{ fileName }}</output>
      <div v-if="!preview" class="sample-row">
        <QButton type="submit" variant="primary">提交</QButton>
        <QButton type="reset">重置</QButton>
      </div>
      <output v-if="submitted && !preview" role="status">{{ submitted }}</output>
    </form>
    <template #controls>
      <label><QCheckbox v-model="disabled" />禁用</label>
      <label><QCheckbox v-model="required" />必填</label>
      <label><QCheckbox v-model="invalid" />错误状态</label>
    </template>
  </DemoFrame>
</template>
