<script lang="ts">
import type { ApiRow } from '../docs/guide'
export const title = '复选框'
export const description =
  '以布尔值绑定选中状态，原生 name 和 value 用于 FormData，标签由 label 关联。'
export const variants = [
  {
    id: 'basic',
    title: '基础复选框',
    description: '以布尔值绑定选中状态，原生 name 和 value 用于 FormData，标签由 label 关联。',
  },
  {
    id: 'indeterminate',
    title: '部分选中',
    description: '用 indeterminate 表示一组项目中的部分内容已选中。',
  },
  { id: 'disabled', title: '禁用状态', description: '禁用后无法交互，表单提交时跳过该字段。' },
  { id: 'required', title: '必填校验', description: '留空提交可查看原生必填校验，填写后再提交。' },
]
export const parameters: ApiRow[] = [
  ['v-model', 'boolean', '—', '选中状态。'],
  ['indeterminate', 'boolean', 'false', '部分选中的视觉和可访问状态。'],
  ['required', 'boolean', 'false', '参与原生表单必填校验。'],
  ['disabled', 'boolean', 'false', '禁用字段，提交时跳过。'],
  ['name', 'string', '—', '原生表单字段名。'],
]
export const styles = ['color-primary', 'color-border', 'color-surface', 'color-focus']
</script>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { QCheckbox, QButton } from '../../src'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode, type ExampleProps } from '../docs/guide'
const props = defineProps<ExampleProps>()
const id = useId()
const value = ref<boolean>(false)
const fileName = ref('')
const required = ref(props.variant.id === 'required')
const disabled = ref(props.variant.id === 'disabled')
const invalid = ref(false)
const indeterminate = ref(props.variant.id === 'indeterminate')
const submitted = ref('')

/** 重置时同步示例状态，让原生表单与双向绑定保持一致。 */
function reset() {
  value.value = false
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
    indeterminate.value && 'indeterminate',
  ]
    .filter(Boolean)
    .join(' ')
  return vueCode(
    'QCheckbox',
    `<label><QCheckbox v-model="value" name="complete" value="yes" ${attrs} />食材已录全</label>`,
    'const value = ref(false)',
  )
})
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <form class="field" @submit.prevent="submit" @reset="reset">
      <label :for="id"
        ><QCheckbox
          :id="id"
          v-model="value"
          name="complete"
          :indeterminate="indeterminate"
          @change="indeterminate = false"
          value="yes"
          :required
          :disabled
        />食材已录全</label
      >
      <div v-if="!preview" class="sample-row">
        <QButton type="submit" variant="primary">提交</QButton>
        <QButton type="reset">重置</QButton>
      </div>
      <output v-if="submitted && !preview" role="status">{{ submitted }}</output>
    </form>
    <template #controls>
      <label><QCheckbox v-model="disabled" />禁用</label>
      <label><QCheckbox v-model="required" />必填</label>
      <label><QCheckbox v-model="indeterminate" />部分选中</label>
    </template>
  </DemoFrame>
</template>
