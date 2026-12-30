<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '多行输入'
export const description = '以字符串绑定多行内容，支持原生行数、字数限制、必填和重置。'
export const variants = [
  {
    id: 'basic',
    title: '基础多行输入',
    description: '以字符串绑定多行内容，支持原生行数、字数限制、必填和重置。',
  },
  { id: 'disabled', title: '禁用状态', description: '禁用后无法交互，表单提交时跳过该字段。' },
  { id: 'required', title: '必填校验', description: '留空提交可查看原生必填校验，填写后再提交。' },
]
export const parameters: ApiRow[] = [
  ['v-model', 'string', '—', '字段内容。'],
  ['required', 'boolean', 'false', '参与原生表单必填校验。'],
  ['disabled', 'boolean', 'false', '禁用字段，提交时跳过。'],
  ['name', 'string', '—', '原生表单字段名。'],
  ['invalid', 'boolean', 'false', '设置错误样式与 aria-invalid。'],
]
export const styles = ['color-primary', 'color-border', 'color-surface', 'color-focus']
</script>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { QTextarea, QButton, QCheckbox } from '../../src'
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
    'QTextarea',
    `<label for="steps">做法</label>
<QTextarea id="steps" v-model="value" name="steps" :rows="3" ${attrs} />`,
    "const value = ref('')",
  )
})
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <form class="field" @submit.prevent="submit" @reset="reset">
      <label :for="id">做法</label>
      <QTextarea
        :id="id"
        v-model="value"
        name="steps"
        :rows="3"
        :maxlength="200"
        :required
        :disabled
        :invalid
        placeholder="按顺序写下步骤"
      />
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
