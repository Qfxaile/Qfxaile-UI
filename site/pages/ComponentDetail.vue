<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { ChevronRight, ChevronLeft, Link2 } from '@lucide/vue'
import { pages } from '../docs/catalog'
import Reference from '../components/Reference.vue'

const props = defineProps<{ current: (typeof pages)[number]; dark: boolean }>()
const index = pages.indexOf(props.current)
const previous = pages[index - 1]
const next = pages[index + 1]
const linkStatus = ref('')
let timer: number

async function copyLink() {
  try {
    await navigator.clipboard.writeText(new URL(props.current.variant.href, location.href).href)
    linkStatus.value = '链接已复制'
  } catch {
    linkStatus.value = '请复制地址栏链接'
  }
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (linkStatus.value = ''), 1800)
}
onUnmounted(() => window.clearTimeout(timer))
</script>

<template>
  <article class="article">
    <div class="crumbs">
      <span>组件</span><ChevronRight /><a :href="current.guide.pages[0].href">{{
        current.guide.title
      }}</a
      ><code>{{ current.guide.name }}</code>
    </div>
    <div class="heading">
      <h1>{{ current.variant.title }}</h1>
      <button aria-label="复制用法链接" title="复制用法链接" class="icon-button" @click="copyLink">
        <Link2 /></button
      ><small role="status">{{ linkStatus }}</small>
    </div>
    <p class="intro">{{ current.variant.description }}</p>
    <component :is="current.guide.default" :variant="current.variant" />
    <Reference :guide="current.guide" :dark />
    <nav class="pager" aria-label="相邻用法">
      <a v-if="previous" :href="previous.variant.href"
        ><ChevronLeft />{{ previous.variant.title }}</a
      >
      <a v-if="next" :href="next.variant.href">{{ next.variant.title }}<ChevronRight /></a>
    </nav>
  </article>
</template>
