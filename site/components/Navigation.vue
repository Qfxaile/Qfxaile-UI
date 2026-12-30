<script setup lang="ts">
import { ref, watch } from 'vue'
import { ChevronDown, Rocket } from '@lucide/vue'
import { guides, startHref } from '../docs/catalog'
const props = defineProps<{ href: string; current?: string }>()
const expanded = ref(props.current)
watch(
  () => props.href,
  () => (expanded.value = props.current),
)
</script>

<template>
  <nav aria-label="组件导航" class="nav-tree">
    <h2>开发指南</h2>
    <a class="nav-item" :class="{ current: href === startHref }" :href="startHref"
      ><Rocket />快速开始</a
    >
    <h2>组件</h2>
    <div v-for="guide in guides" :key="guide.name" class="nav-group">
      <div class="nav-root" :class="{ current: guide.name === current }">
        <a class="nav-item" :href="guide.pages[0].href" @click="expanded = guide.name">
          <component :is="guide.icon" />{{ guide.title }} <small>{{ guide.name }}</small>
        </a>
        <button
          :aria-label="guide.title + '子目录'"
          :aria-expanded="expanded === guide.name"
          @click="expanded = expanded === guide.name ? undefined : guide.name"
        >
          <ChevronDown />
        </button>
      </div>
      <div v-if="expanded === guide.name" class="nav-children">
        <a
          v-for="page in guide.pages"
          :key="page.href"
          :href="page.href"
          :aria-current="page.href === href ? 'page' : undefined"
          >{{ page.title }}</a
        >
      </div>
    </div>
  </nav>
</template>

<style>
.nav-tree {
  padding: 25px 16px 32px;
  font-size: 14px;
}
.nav-tree h2 {
  color: var(--ghost);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 12px 10px;
}
.nav-tree h2:not(:first-child) {
  margin-top: 26px;
}
.nav-root,
.nav-item,
.nav-children a {
  display: flex;
  align-items: center;
  border-radius: 8px;
}
.nav-item {
  white-space: nowrap;
  flex: 1;
  min-height: 41px;
  padding: 0 12px;
  gap: 10px;
  font-weight: 550;
}
.nav-root .nav-item {
  padding-right: 0;
}
.nav-group + .nav-group {
  margin-top: 4px;
}
.nav-item small,
.gallery-list small {
  font:
    12px/1.5 Inter,
    system-ui,
    sans-serif;
  color: var(--ghost);
}
.nav-root button {
  width: 32px;
  height: 36px;
  color: var(--ghost);
}
.nav-root button svg {
  width: 15px;
  transform: rotate(-90deg);
}
.nav-root button[aria-expanded='true'] svg {
  transform: none;
}
.current {
  background: var(--selected);
  color: var(--accent);
}
.current :is(small, button) {
  color: inherit;
}
.nav-children {
  margin: 7px 0 12px 20px;
  border-left: 1px solid var(--line);
  display: grid;
  gap: 1px;
}
.nav-children a {
  margin-left: 9px;
  position: relative;
  padding: 6px 11px;
  font-size: 13.5px;
  color: var(--qfx-color-muted);
}
.nav-children a[aria-current] {
  color: var(--accent);
  font-weight: 650;
}
.nav-children a[aria-current]::before {
  content: '';
  position: absolute;
  left: -11px;
  width: 3px;
  height: 21px;
  background: var(--selected-line);
  border-radius: 2px;
}
</style>
