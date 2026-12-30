<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { BookOpen, ExternalLink, Menu, Moon, Search, Sun, X, Layers } from '@lucide/vue'
import { homeHref, pages, startHref } from './docs/catalog'
import Navigation from './components/Navigation.vue'
import Gallery from './components/Gallery.vue'
import ComponentDetail from './pages/ComponentDetail.vue'
import SearchDialog from './components/SearchDialog.vue'
import GettingStarted from './pages/GettingStarted.vue'

const href = ref(location.hash || homeHref)
const start = computed(() => href.value === startHref)
const current = computed(() => pages.find((page) => page.variant.href === href.value))
const dark = ref(false)
const search = ref<InstanceType<typeof SearchDialog>>()
const drawer = ref<HTMLDialogElement>()
const panel = ref<'目录' | '样式预览'>()
const content = ref<HTMLElement>()

function showPanel(name: '目录' | '样式预览') {
  panel.value = name
  drawer.value?.showModal()
}

/** 哈希地址支持静态部署和浏览器前进、后退。 */
async function navigate() {
  href.value = location.hash || homeHref
  document.title =
    (start.value ? '快速开始' : (current.value?.variant.title ?? '未找到用法')) + ' · Qfxaile UI'
  drawer.value?.close()
  await nextTick()
  if (content.value) content.value.scrollTop = 0
  document.querySelector('.desktop-nav [aria-current]')?.scrollIntoView({ block: 'nearest' })
}
function shortcut(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    drawer.value?.close()
    search.value?.open()
  }
}
onMounted(() => {
  navigate()
  window.addEventListener('hashchange', navigate)
  window.addEventListener('keydown', shortcut)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate)
  window.removeEventListener('keydown', shortcut)
})
</script>

<template>
  <div class="docs" :class="{ dark }">
    <header class="topbar">
      <div class="brand-area">
        <button aria-label="打开目录" class="icon-button menu-trigger" @click="showPanel('目录')">
          <Menu />
        </button>
        <a class="brand" :href="homeHref"
          ><span class="mark" aria-hidden="true"></span>Qfxaile UI</a
        >
      </div>
      <div class="top-content">
        <button class="search-trigger" aria-label="搜索组件" @click="search?.open()">
          <Search /><span>搜索组件或用法</span><kbd>Ctrl K</kbd>
        </button>
        <div class="tools">
          <a class="guide-link" :href="startHref"><BookOpen />快速开始</a>
          <a
            class="repo-link"
            href="https://github.com/Qfxaile/Qfxaile-UI"
            target="_blank"
            rel="noopener"
            >GitHub<ExternalLink
          /></a>
          <button
            class="icon-button"
            :aria-label="dark ? '切换浅色模式' : '切换深色模式'"
            @click="dark = !dark"
          >
            <Sun v-if="dark" /><Moon v-else />
          </button>
          <button
            class="icon-button preview-trigger"
            aria-label="打开样式预览"
            @click="showPanel('样式预览')"
          >
            <Layers />
          </button>
        </div>
      </div>
    </header>
    <aside class="desktop-nav"><Navigation :href :current="current?.guide.name" /></aside>
    <main ref="content" tabindex="-1">
      <ComponentDetail v-if="current" :key="href" :current :dark />
      <GettingStarted v-else-if="start" />
      <article v-else class="article">
        <h1>未找到用法</h1>
        <a :href="homeHref">返回组件文档</a>
      </article>
    </main>
    <aside class="desktop-gallery"><Gallery :guide="current?.guide" :href /></aside>
    <dialog
      ref="drawer"
      class="drawer"
      :class="{ right: panel === '样式预览' }"
      :aria-label="panel"
      @close="panel = undefined"
      @click.self="drawer?.close()"
    >
      <div
        v-if="panel"
        class="drawer-inner"
        @click="($event.target as Element).closest('a') && drawer?.close()"
      >
        <button class="icon-button close" aria-label="关闭" @click="drawer?.close()"><X /></button>
        <Navigation v-if="panel === '目录'" :href :current="current?.guide.name" />
        <Gallery v-else :guide="current?.guide" :href />
      </div>
    </dialog>
    <SearchDialog ref="search" />
  </div>
</template>
