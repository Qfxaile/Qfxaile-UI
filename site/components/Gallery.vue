<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue'
import { ArrowUpRight, Layers, Check } from '@lucide/vue'
import { guides, type ComponentGuide } from '../docs/catalog'
const props = defineProps<{ guide?: ComponentGuide; href: string }>()
const all = ref(false)
const list = computed(() => (all.value || !props.guide ? guides : [props.guide]))
const panel = ref<HTMLElement>()
/** 仅滚动预览列表，保持中栏阅读位置独立。 */
function revealActive() {
  const active = panel.value?.querySelector('.thumbnail:has([aria-current])')
  if (active) active.scrollIntoView({ block: 'nearest' })
  else if (panel.value) panel.value.scrollTop = 0
}
onMounted(revealActive)
watch([() => props.href, all], revealActive, { flush: 'post' })
</script>

<template>
  <div class="gallery-head">
    <h2><Layers />样式预览</h2>
    <button v-if="guide" :aria-pressed="all" @click="all = !all">
      {{ all ? '仅当前组件' : '全部组件' }}
    </button>
  </div>
  <div ref="panel" class="gallery-list" aria-label="样式列表">
    <section v-for="item in list" :key="item.name">
      <h3 v-if="list.length > 1">
        {{ item.title }} <small>{{ item.name }}</small>
      </h3>
      <div v-for="variant in item.pages" :key="variant.href" class="thumbnail">
        <a :href="variant.href" :aria-current="variant.href === href ? 'page' : undefined">
          {{ variant.title }}<Check v-if="variant.href === href" /><ArrowUpRight v-else />
        </a>
        <div inert class="thumbnail-body"><component :is="item.default" :variant preview /></div>
      </div>
    </section>
  </div>
</template>

<style>
.gallery-head,
.gallery-head h2,
.thumbnail a {
  display: flex;
  align-items: center;
}
.gallery-head {
  padding: 25px 22px 18px;
  justify-content: space-between;
  gap: 10px;
}
.gallery-head h2 {
  font-size: 16px;
  font-weight: 650;
  gap: 9px;
}
.gallery-head button {
  font-size: 13px;
  color: var(--accent);
}
.gallery-head button:hover {
  text-decoration: underline;
}
.gallery-list {
  padding: 2px 20px 22px;
  overflow: auto;
  scroll-padding-block: 12px;
}
.gallery-list h3 {
  margin: 16px 0 10px;
  font-size: 14px;
}
.thumbnail {
  position: relative;
  margin-bottom: 12px;
  padding: 14px 16px 16px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--qfx-color-surface);
  box-shadow: 0 2px 5px #192e2604;
}
.thumbnail:has(a[aria-current]) {
  border-color: var(--selected-line);
  box-shadow: 0 0 0 2px var(--selected);
}
.thumbnail:hover {
  border-color: var(--selected-line);
}
.thumbnail a {
  font-size: 13px;
  font-weight: 550;
  justify-content: space-between;
  margin-bottom: 10px;
}
.thumbnail a[aria-current],
.thumbnail:hover a {
  color: var(--accent);
}
.thumbnail a::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: 12px;
}
.thumbnail a svg.lucide {
  width: 15px;
  height: 15px;
}
.thumbnail a:not([aria-current]) svg {
  color: var(--ghost);
}
.thumbnail-body {
  font-size: 14px;
  pointer-events: none;
}
.thumbnail-body .qfx-page-header h1 {
  font-size: 20px;
}
.thumbnail-body .qfx-empty {
  padding: 16px 10px;
}
.thumbnail-body .qfx-control {
  font-size: 13px;
  min-height: 37px;
  padding: 8px 11px;
}
.thumbnail-body .qfx-input::placeholder {
  color: var(--ghost);
}
</style>
