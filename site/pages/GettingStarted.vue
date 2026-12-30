<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import { homeHref } from '../docs/catalog'
import CodeBlock from '../components/CodeBlock.vue'
</script>

<template>
  <article class="article start">
    <div class="crumbs">开发指南</div>
    <h1>快速开始</h1>
    <p class="intro">Qfxaile UI 适用于 Vue 3.5 及以上的 3.x 项目。</p>
    <h2>安装</h2>
    <p>将 COMMIT_SHA 换成要锁定的提交 SHA，然后使用 Bun 安装。</p>
    <CodeBlock
      language="Bun"
      code='bun add --exact "@qfxaile/ui@git+https://github.com/Qfxaile/Qfxaile-UI.git#COMMIT_SHA"'
    />
    <h2>引入组件和主题</h2>
    <p>在应用入口引入一次样式，按需导入组件。在样式表中覆盖 --qfx-* 变量可以调整主题。</p>
    <CodeBlock
      language="TypeScript"
      :code="'import \'@qfxaile/ui/style.css\'\nimport { QInput } from \'@qfxaile/ui\''"
    />
    <a class="first-example" :href="homeHref">试用输入框 <ChevronRight /></a>
  </article>
</template>
