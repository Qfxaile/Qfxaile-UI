<script setup lang="ts">
import { ref, useTemplateRef, watch } from 'vue'
import { ChevronRight } from '@lucide/vue'
import type { ComponentGuide } from '../docs/catalog'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ guide: ComponentGuide; dark: boolean }>()
const sourceOpen = ref(false)
const tables = ['参数与用法', '样式变量']
const selected = ref(tables[0])
const reference = useTemplateRef('reference')
const variables = ref<{ name: string; value: string; isColor: boolean }[]>([])
/** 等主题类名更新到 DOM 后，再读取示例继承的实际值。 */
watch(
  [selected, () => props.dark],
  () => {
    if (!reference.value || selected.value !== tables[1]) return
    const css = getComputedStyle(reference.value)
    variables.value = props.guide.styles.map((key) => {
      const name = '--qfx-' + key
      const value = css.getPropertyValue(name).trim()
      return { name, value, isColor: CSS.supports('color', value) }
    })
  },
  { flush: 'post' },
)
</script>

<template>
  <section ref="reference" class="reference" aria-label="组件接口">
    <div class="ref-tabs">
      <button
        v-for="tab in tables"
        :key="tab"
        :aria-pressed="tab === selected"
        @click="selected = tab"
      >
        {{ tab }}
      </button>
    </div>
    <div class="table-wrap">
      <table v-if="selected === tables[0]">
        <thead>
          <tr>
            <th>名称</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[name, type, initial, info] in guide.parameters" :key="name">
            <td>
              <code>{{ name }}</code>
            </td>
            <td>
              <code>{{ type }}</code>
            </td>
            <td>{{ initial }}</td>
            <td>{{ info }}</td>
          </tr>
        </tbody>
      </table>
      <table v-else>
        <thead>
          <tr>
            <th>CSS 变量</th>
            <th>当前值</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="{ name, value, isColor } in variables" :key="name">
            <td>
              <code>{{ name }}</code>
            </td>
            <td>
              <span v-if="isColor" class="swatch" :style="{ backgroundColor: value }"></span
              ><code>{{ value }}</code>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <details @toggle="sourceOpen = ($event.target as HTMLDetailsElement).open">
      <summary><ChevronRight />完整示例源码 · {{ guide.name }}.vue</summary>
      <CodeBlock v-if="sourceOpen" :code="guide.source" />
    </details>
  </section>
</template>

<style>
.reference {
  margin-top: 28px;
}
.ref-tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 16px;
}
.ref-tabs button {
  padding: 0 0 11px;
  color: var(--qfx-color-muted);
  font-weight: 550;
}
.ref-tabs button[aria-pressed='true'] {
  box-shadow: 0 2px var(--accent);
  color: var(--accent);
}
.table-wrap {
  overflow: auto;
  border-radius: 11px;
  border: 1px solid var(--line);
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}
th,
td {
  padding: 12px 14px;
}
th {
  background: var(--rail);
  white-space: nowrap;
  font-weight: 600;
}
td {
  border-top: 1px solid var(--line);
  color: var(--qfx-color-muted);
}
td:first-child {
  color: var(--accent);
}
td:not(:last-child) {
  white-space: nowrap;
}
td:last-child {
  min-width: 160px;
}
td code {
  font-size: 12px;
}
.swatch {
  display: inline-block;
  vertical-align: middle;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  margin-right: 7px;
  border: 1px solid var(--line);
}
summary {
  font-size: 14px;
  gap: 6px;
  padding: 16px 0;
}
summary::-webkit-details-marker {
  display: none;
}
details[open] summary svg {
  transform: rotate(90deg);
}
details pre {
  max-height: 65vh;
}
</style>
