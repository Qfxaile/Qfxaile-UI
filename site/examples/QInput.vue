<script lang="ts">
import type { ApiRow, Variant } from '../docs/guide'
import { QInput } from '../../src'

/** 输入类型以组件公开契约为准，示例标题与字段标签单独配置。 */
type InputVariant = Variant & {
  type: NonNullable<InstanceType<typeof QInput>['$props']['type']>
  label: string
  placeholder: string
}

export const title = '输入框'
export const description = '输入和编辑单行文本，通过 v-model 绑定字符串。'
export const variants: InputVariant[] = [
  {
    id: 'text',
    title: '基础输入框',
    description:
      '使用 v-model 双向绑定输入内容。设置 placeholder 提供输入提示，并用 label 标明字段名称。',
    type: 'text',
    label: '用户名',
    placeholder: '请输入用户名',
  },
  {
    id: 'number',
    title: '数字输入框',
    description: '使用原生 min、max 和 step 校验，绑定结果保留字符串。',
    type: 'number',
    label: '份数',
    placeholder: '请输入份数',
  },
  {
    id: 'date',
    title: '日期输入框',
    description: '绑定 YYYY-MM-DD 格式的本地日历日期。',
    type: 'date',
    label: '安排日期',
    placeholder: '请选择日期',
  },
  {
    id: 'password',
    title: '密码输入框',
    description:
      '将 type 设为 password，浏览器会遮挡输入内容。可用 autocomplete="new-password" 标记新密码。',
    type: 'password',
    label: '新密码',
    placeholder: '请输入密码',
  },
  {
    id: 'email',
    title: '邮箱输入框',
    description: '使用 type="email" 启用原生邮箱格式校验。输入地址后移开焦点即可检查格式。',
    type: 'email',
    label: '邮箱地址',
    placeholder: 'name@example.com',
  },
  {
    id: 'digits',
    title: '纯数字输入框',
    description:
      '用 inputmode="numeric" 调出数字键盘，输入和粘贴时过滤非数字字符。以字符串保存验证码，保留前导零。',
    type: 'text',
    label: '验证码',
    placeholder: '请输入数字验证码',
  },
  {
    id: 'search',
    title: '搜索框',
    description:
      '使用 type="search" 输入关键词。在支持的浏览器中，可通过输入框内的清除按钮删除内容。',
    type: 'search',
    label: '搜索项目',
    placeholder: '输入关键词搜索',
  },
  {
    id: 'required',
    title: '必填输入框',
    description:
      '原生 required 属性参与表单校验。留空并移开焦点可查看必填提示，填入内容后提示消失。',
    type: 'text',
    label: '项目名称',
    placeholder: '请输入项目名称',
  },
  {
    id: 'invalid',
    title: '错误状态',
    description:
      '校验失败时设置 invalid，用 aria-describedby 关联错误说明。关闭下方的错误状态可恢复普通样式。',
    type: 'text',
    label: '邀请码',
    placeholder: '请输入邀请码',
  },
  {
    id: 'disabled',
    title: '禁用状态',
    description: '设置 disabled 后，用户无法编辑或聚焦该字段，浏览器提交表单时会跳过它。',
    type: 'text',
    label: '工作区',
    placeholder: '当前工作区',
  },
  {
    id: 'tel',
    title: '电话输入框',
    description: '使用 type="tel" 提示移动设备显示电话键盘。电话号码可以包含区号、空格和加号。',
    type: 'tel',
    label: '联系电话',
    placeholder: '请输入联系电话',
  },
  {
    id: 'url',
    title: '网址输入框',
    description: '使用 type="url" 校验完整网址。输入含协议的地址，例如 https://example.com。',
    type: 'url',
    label: '网站地址',
    placeholder: 'https://example.com',
  },
]
export const parameters: ApiRow[] = [
  ['v-model', 'string', '—', '绑定输入值，通过 update:modelValue 更新。'],
  ['type', 'string', 'text', '可选 text、password、email、search、tel、url、number、date。'],
  ['invalid', 'boolean', 'false', '显示错误样式并设置 aria-invalid。'],
  ['placeholder', 'string', '—', '原生占位提示。'],
  ['required', 'boolean', 'false', '原生必填校验。'],
  ['disabled', 'boolean', 'false', '禁止聚焦、编辑和提交。'],
  ['inputmode', 'string', '—', '原生虚拟键盘类型提示。'],
  ['autocomplete', 'string', '—', '告知浏览器可自动填充的内容类型。'],
  ['aria-describedby', 'string', '—', '关联说明或错误消息的元素 ID。'],
  ['@input', 'Event', '—', '原生输入事件。'],
  ['@blur', 'FocusEvent', '—', '输入框失去焦点时触发。'],
]
export const styles = [
  'control-height',
  'radius-control',
  'color-border',
  'color-focus',
  'color-surface',
  'tone-danger-text',
  'tone-danger-bg',
]
</script>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import DemoFrame from '../components/DemoFrame.vue'
import { vueCode } from '../docs/guide'

const props = defineProps<{ variant: InputVariant; preview?: boolean }>()
const field = props.variant
const digits = field.id === 'digits'
const fieldId = useId()
const initial = field.id === 'invalid' ? 'ABC' : field.id === 'disabled' ? '设计工作区' : ''
const samples: Record<string, string> = {
  password: 'example',
  digits: '001234',
  email: 'demo@example.com',
}
const value = ref(props.preview ? (samples[field.id] ?? initial) : initial)
const required = ref(field.id === 'required')
const disabled = ref(field.id === 'disabled')
const invalid = ref(field.id === 'invalid')
const validation = ref('')
const error = computed(() =>
  disabled.value ? '' : invalid.value ? '请检查输入内容。' : validation.value,
)

function reset() {
  value.value = initial
  required.value = field.id === 'required'
  disabled.value = field.id === 'disabled'
  invalid.value = field.id === 'invalid'
  validation.value = ''
}

/** 同步清理原生输入值，即使过滤后的字符串与上一次相同。 */
function onInput(event: Event) {
  const input = event.target as HTMLInputElement
  if (digits) {
    input.value = input.value.replace(/\D/g, '')
    value.value = input.value
  }
  validation.value = ''
}

function validate(event: FocusEvent) {
  const { validity } = event.target as HTMLInputElement
  if (validity.valueMissing) validation.value = '请填写' + field.label + '。'
  else if (validity.typeMismatch) validation.value = '请输入有效的' + field.label + '。'
}

/** 示例代码随演示开关更新，展示该用法需要的属性和校验逻辑。 */
const code = computed(() => {
  const showError = invalid.value && !disabled.value
  const check =
    !showError &&
    !disabled.value &&
    (required.value || field.type === 'email' || field.type === 'url')
  const attrs = [
    'v-model="value"',
    field.type !== 'text' && `type="${field.type}"`,
    `placeholder="${field.placeholder}"`,
    field.type === 'password' && 'autocomplete="new-password"',
    digits && 'inputmode="numeric"',
    digits && '@input="filterDigits"',
    required.value && 'required',
    disabled.value && 'disabled',
    check && '@blur="validate"',
    check && !digits && '@input="error = \'\'"',
    showError ? 'invalid' : check && ':invalid="Boolean(error)"',
    (showError || check) && 'aria-describedby="field-error"',
  ].filter(Boolean)
  let setup = `const value = ref('${initial}')`
  if (check)
    setup += `
const error = ref('')

function validate(event: FocusEvent) {
  const input = event.target as HTMLInputElement
  error.value = input.validationMessage
}`
  if (digits)
    setup += `

function filterDigits(event: Event) {
  const input = event.target as HTMLInputElement
  input.value = input.value.replace(/\\D/g, '')
  value.value = input.value${check ? "\n  error.value = ''" : ''}
}`
  let template = `<label>
  ${field.label}${required.value ? ' *' : ''}
  <QInput
    ${attrs.join('\n    ')}
  />
</label>`
  if (showError || check)
    template += '\n<p id="field-error">' + (showError ? '请检查输入内容。' : '{{ error }}') + '</p>'
  return vueCode('QInput', template, setup)
})
</script>

<template>
  <DemoFrame :preview :code @reset="reset">
    <div class="field">
      <label v-if="!preview" :for="fieldId"
        >{{ field.label }}<span v-if="required" class="error"> *</span></label
      >
      <QInput
        :id="fieldId"
        v-model="value"
        :type="field.type"
        :placeholder="field.placeholder"
        :inputmode="digits ? 'numeric' : undefined"
        :autocomplete="field.type === 'password' ? 'new-password' : undefined"
        :required
        :disabled
        :invalid="!!error"
        :aria-describedby="error ? fieldId + '-error' : undefined"
        @input="onInput"
        @blur="validate"
      />
      <span v-if="error && !preview" :id="fieldId + '-error'" role="status" class="error">{{
        error
      }}</span>
    </div>
    <template #controls>
      <label
        ><input
          type="checkbox"
          role="switch"
          v-model="required"
          @change="validation = ''"
        />必填</label
      >
      <label
        ><input
          type="checkbox"
          role="switch"
          v-model="disabled"
          @change="validation = ''"
        />禁用</label
      >
      <label><input type="checkbox" role="switch" v-model="invalid" />错误状态</label>
    </template>
  </DemoFrame>
</template>
