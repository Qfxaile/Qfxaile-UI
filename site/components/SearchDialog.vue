<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Search, CornerDownLeft } from '@lucide/vue'
import { pages } from '../docs/catalog'

const dialog = ref<HTMLDialogElement>()
const query = ref('')
const index = ref(0)
const results = computed(() => {
  const terms = query.value.toLowerCase().trim().split(/\s+/)
  return pages.filter(({ guide, variant }) => {
    const keywords = [
      guide.name,
      guide.title,
      guide.description,
      variant.title,
      variant.id,
      variant.description,
    ]
      .join(' ')
      .toLowerCase()
    return terms.every((term) => keywords.includes(term))
  })
})
watch(query, () => (index.value = 0))
watch(
  [index, query],
  () => dialog.value?.querySelector('.selected')?.scrollIntoView({ block: 'nearest' }),
  { flush: 'post' },
)
function open() {
  query.value = ''
  index.value = 0
  dialog.value?.showModal()
}
function choose() {
  const result = results.value[index.value]
  if (result) {
    location.hash = result.variant.href
    dialog.value?.close()
  }
}
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="search-dialog" aria-label="搜索文档" @click.self="dialog?.close()">
    <div class="search-input">
      <Search />
      <input
        type="search"
        autofocus
        aria-label="搜索组件或用法"
        placeholder="搜索组件或用法"
        v-model="query"
        @keydown.down.prevent="index = Math.min(index + 1, Math.max(0, results.length - 1))"
        @keydown.up.prevent="index = Math.max(0, index - 1)"
        @keydown.enter="!$event.isComposing && choose()"
      />
      <button @click="dialog?.close()">Esc</button>
    </div>
    <div class="results">
      <a
        v-for="({ guide, variant }, i) in results"
        :key="variant.href"
        :href="variant.href"
        :class="{ selected: index === i }"
        @click="dialog?.close()"
      >
        <component :is="guide.icon" /><span>{{ guide.title }}</span
        >{{ variant.title }}<CornerDownLeft v-if="i === index" />
      </a>
      <p v-if="!results.length" role="status">未找到相关用法，试试组件名或其他关键词。</p>
    </div>
  </dialog>
</template>

<style>
.search-dialog {
  margin: 12dvh auto auto;
  border-radius: 16px;
  width: min(90%, 560px);
  box-shadow: 0 24px 64px #06151030;
}
.search-input,
.results a {
  display: flex;
  align-items: center;
  gap: 12px;
}
.search-input {
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
}
.search-input input {
  border: 0;
  outline: none;
  min-width: 0;
  flex: 1;
  font: inherit;
  color: inherit;
  background: none;
}
.search-input button {
  color: var(--ghost);
}
.results {
  max-height: 55dvh;
  overflow: auto;
  padding: 10px;
  font-size: 14px;
}
.results a,
.results p {
  padding: 10px 12px;
  border-radius: 8px;
}
.results a span {
  color: var(--ghost);
  width: 62px;
}
.results a.selected {
  background: var(--selected);
  color: var(--accent);
}
.results a:hover {
  background: var(--qfx-color-hover);
}
.results a svg:last-child {
  margin-left: auto;
}
</style>
