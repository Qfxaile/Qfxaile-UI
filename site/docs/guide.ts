import type { Component } from 'vue'

/** 样式标识用于链接，同一组件内唯一。 */
export interface Variant {
  id: string
  title: string
  description: string
}

/** 参数、事件和插槽均按名称、类型、默认值、说明展示。 */
export type ApiRow = [name: string, type: string, initial: string, description: string]

/** 文档从同名示例读取导航、用法和组件契约。 */
export interface Guide {
  default: Component
  title: string
  description: string
  variants: readonly Variant[]
  parameters: ApiRow[]
  styles: string[]
}

/** 样式预览和详情使用同一示例，预览仅呈现控件。 */
export interface ExampleProps {
  variant: Variant
  preview?: boolean
}

export const toneParameter: ApiRow = [
  'tone',
  'string',
  'neutral',
  '可选 neutral、success、warning、danger。',
]
export const toneStyles = [
  'tone-neutral-bg',
  'tone-neutral-text',
  'tone-success-bg',
  'tone-success-text',
  'tone-warning-bg',
  'tone-warning-text',
  'tone-danger-bg',
  'tone-danger-text',
]

/** 生成可放入应用的单文件示例，样式由应用入口统一引入。 */
export function vueCode(components: string, template: string, setup = '') {
  const script = [
    setup && "import { ref } from 'vue'",
    'import { ' + components + " } from '@qfxaile/ui'",
    setup && '\n' + setup,
  ]
    .filter(Boolean)
    .join('\n')
  const markup = template
    .split('\n')
    .map((line) => '  ' + line)
    .join('\n')
  return `<script setup lang="ts">
${script}
</script>

<template>
${markup}
</template>`
}
