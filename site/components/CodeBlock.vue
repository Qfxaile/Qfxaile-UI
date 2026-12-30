<script lang="ts">
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'

hljs.registerLanguage('xml', xml)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('javascript', javascript)
</script>

<script setup lang="ts">
import { computed, ref, onUnmounted } from 'vue'
import { Check, Copy, CodeXml } from '@lucide/vue'

const props = withDefaults(
  defineProps<{ code: string; language?: 'Vue' | 'TypeScript' | 'Bun' }>(),
  { language: 'Vue' },
)
const status = ref('复制代码')
let timer: number

/** 仅将高亮器转义后的本地示例源码插入页面。 */
const highlighted = computed(() => {
  if (props.language === 'Bun') return ''
  const language = props.language === 'Vue' ? 'xml' : 'typescript'
  return hljs.highlight(props.code, { language }).value
})

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    status.value = '已复制'
  } catch {
    status.value = '请手动复制'
  }
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (status.value = '复制代码'), 1800)
}

onUnmounted(() => window.clearTimeout(timer))
</script>

<template>
  <div class="code-box">
    <div class="code-bar">
      <span><CodeXml />{{ language }}</span>
      <button type="button" @click="copy" aria-live="polite">
        <Check v-if="status === '已复制'" /><Copy v-else />{{ status }}
      </button>
    </div>
    <pre
      tabindex="0"
    ><code v-if="language==='Bun'">{{code}}</code><code v-else v-html="highlighted"></code></pre>
  </div>
</template>

<style>
.code-box {
  border-radius: 13px;
  background: #172322;
  color: #e4eeed;
  overflow: hidden;
  font:
    13px/1.7 'IBM Plex Mono',
    ui-monospace,
    monospace;
}
.code-bar {
  border-bottom: 1px solid #ffffff16;
  color: #b5c7c3;
  font:
    13px/1.5 Inter,
    system-ui,
    sans-serif;
}
.code-bar span {
  gap: 9px;
}
.code-bar span svg {
  color: #68dcb3;
}
.code-bar button {
  color: inherit;
}
.code-bar button:hover {
  color: white;
}
.code-box pre {
  margin: 0;
  overflow: auto;
  padding: 16px 20px 19px;
  tab-size: 2;
  scrollbar-color: #495957 transparent;
}
.code-box pre:focus-visible {
  outline-offset: -3px;
}
.hljs-keyword,
.hljs-literal {
  color: #d2b3fb;
}
.hljs-string {
  color: #f2d298;
}
.hljs-attr,
.hljs-title {
  color: #94c8ff;
}
.hljs-tag {
  color: #9cb5b1;
}
.hljs-name,
.hljs-built_in {
  color: #76e2b8;
}
.hljs-comment {
  color: #a4b3ae;
}
@media (max-width: 820px) {
  .code-box {
    font-size: 12px;
  }
  .code-box pre {
    padding: 14px;
  }
}
</style>
