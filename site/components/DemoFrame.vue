<script setup lang="ts">
import { RotateCcw } from '@lucide/vue'
import CodeBlock from './CodeBlock.vue'

defineProps<{ preview?: boolean; code: string }>()
const emit = defineEmits<{ reset: [] }>()
</script>

<template>
  <slot v-if="preview" />
  <template v-else>
    <section class="playground" aria-label="交互示例">
      <div class="playground-bar">
        <h2><span class="live-dot"></span>实时演示</h2>
        <button type="button" @click="emit('reset')"><RotateCcw />重置</button>
      </div>
      <div class="canvas"><slot /></div>
      <div v-if="$slots.controls" class="demo-controls"><slot name="controls" /></div>
    </section>
    <section class="usage">
      <h2>示例代码</h2>
      <CodeBlock :code="code" />
    </section>
  </template>
</template>
