<script setup lang="ts">
import type { Component } from 'vue'

type Example = { default: Component; title: string; description: string }

/** 同一份 Vue 文件同时提供可运行示例与源码，新增文件由 Vite 自动发现。 */
const examples = import.meta.glob<Example>('./examples/Q*.vue', { eager: true })
const sources = import.meta.glob<string>('./examples/Q*.vue', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const components = Object.entries(examples)
  .map(([path, example]) => ({
    name: path.slice('./examples/'.length, -4),
    example,
    source: sources[path],
  }))
  .sort((left, right) => left.name.localeCompare(right.name))
</script>

<template>
  <div class="layout">
    <aside>
      <a class="brand" href="#top">Qfxaile UI</a>
      <nav aria-label="文档目录">
        <a href="#start">快速开始</a>
        <a v-for="item in components" :key="item.name" :href="'#' + item.name"
          >{{ item.example.title }} <small>{{ item.name }}</small></a
        >
      </nav>
    </aside>
    <main id="top">
      <header class="hero">
        <p class="stack">Vue 3 · TypeScript</p>
        <h1>Qfxaile UI</h1>
        <p>为个人项目提供统一样式与交互的 Vue 组件库。</p>
      </header>
      <section id="start">
        <h2>快速开始</h2>
        <p>用 Bun 安装。将 <code>COMMIT_SHA</code> 换成要锁定的提交 SHA。</p>
        <pre><code>bun add --exact "@qfxaile/ui@git+https://github.com/Qfxaile/Qfxaile-UI.git#COMMIT_SHA"</code></pre>
        <pre><code>import { QButton } from '@qfxaile/ui'
import '@qfxaile/ui/style.css'</code></pre>
        <p>Vue 版本要求为 3.5 或更高的 3.x。通过 <code>--qfx-*</code> CSS 变量可以调整主题。</p>
      </section>
      <section v-for="item in components" :id="item.name" :key="item.name">
        <h2>
          {{ item.example.title }} <code>{{ item.name }}</code>
        </h2>
        <p>{{ item.example.description }}</p>
        <div class="demo"><component :is="item.example.default" /></div>
        <details>
          <summary>查看示例源码</summary>
          <pre><code>{{ item.source }}</code></pre>
        </details>
      </section>
    </main>
  </div>
</template>
