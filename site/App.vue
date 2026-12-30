<script setup lang="ts">
import { computed, ref } from 'vue'
import { QAlert, QBadge, QButton, QEmptyState, QInput, QPageHeader } from '../src'

const components = [
  { name: 'QButton', title: '按钮', description: '用于操作和表单提交。支持 type、variant、disabled 和 busy。', code: '<QButton variant="primary" @click="save">保存</QButton>' },
  { name: 'QInput', title: '输入框', description: '通过 v-model 绑定字符串。使用 label 关联输入框，使用 invalid 标记错误。', code: '<label for="query">关键词</label>\n<QInput id="query" v-model="query" type="search" />' },
  { name: 'QBadge', title: '状态标签', description: '用于简短状态。tone 支持 neutral、success、warning 和 danger。', code: '<QBadge tone="success">已完成</QBadge>' },
  { name: 'QAlert', title: '提示', description: '用于显示操作结果。支持与状态标签相同的 tone，紧急消息可以设置 urgent。', code: '<QAlert tone="success">设置已保存。</QAlert>' },
  { name: 'QEmptyState', title: '空状态', description: '通过 title 和 description 描述当前状态。默认插槽可放置后续操作。', code: '<QEmptyState title="暂无记录" description="新建记录后会显示在这里。" />' },
  { name: 'QPageHeader', title: '页头', description: '通过 title 和 description 说明页面用途。actions 插槽可放置页面操作。', code: '<QPageHeader title="项目列表">\n  <template #actions><QButton>新建项目</QButton></template>\n</QPageHeader>' },
] as const
const count = ref(0)
const query = ref('')
const invalid = computed(() => query.value.length > 12)
const urgent = ref(false)
const empty = ref(true)
const headerAction = ref(false)
</script>

<template>
  <div class="layout">
    <aside>
      <a class="brand" href="#top">Qfxaile UI</a>
      <nav aria-label="文档目录">
        <a href="#start">快速开始</a>
        <a v-for="item in components" :key="item.name" :href="'#' + item.name">{{ item.title }} <small>{{ item.name }}</small></a>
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
        <h2>{{ item.title }} <code>{{ item.name }}</code></h2>
        <p>{{ item.description }}</p>
        <div class="demo">
          <template v-if="item.name === 'QButton'">
            <QButton variant="primary" @click="count++">点击计数</QButton><QButton @click="count = 0">重置</QButton><QButton busy>处理中</QButton><output aria-live="polite">{{ count }} 次</output>
          </template>
          <div v-else-if="item.name === 'QInput'" class="field">
            <label for="sample-query">关键词</label><QInput id="sample-query" v-model="query" type="search" :invalid="invalid" aria-describedby="query-summary" />
            <span id="query-summary">{{ invalid ? '请输入最多 12 个字符。' : '当前输入：' + (query || '空') }}</span>
          </div>
          <template v-else-if="item.name === 'QBadge'">
            <QBadge>草稿</QBadge><QBadge tone="success">已完成</QBadge><QBadge tone="warning">待处理</QBadge><QBadge tone="danger">失败</QBadge>
          </template>
          <template v-else-if="item.name === 'QAlert'">
            <QAlert :urgent="urgent" :tone="urgent ? 'danger' : 'success'">{{ urgent ? '保存失败，请重试。' : '设置已保存。' }}</QAlert><QButton @click="urgent = !urgent">切换提示</QButton>
          </template>
          <div v-else-if="item.name === 'QEmptyState'" class="wide">
            <QEmptyState v-if="empty" title="暂无记录" description="新建记录后会显示在这里。"><QButton @click="empty = false">新建记录</QButton></QEmptyState>
            <QButton v-else @click="empty = true">恢复空状态</QButton>
          </div>
          <div v-else class="wide">
            <QPageHeader title="项目列表" description="查看并管理你的项目。"><template #actions><QButton variant="primary" @click="headerAction = !headerAction">新建项目</QButton></template></QPageHeader>
            <QAlert v-if="headerAction" tone="success">已触发新建操作。</QAlert>
          </div>
        </div>
        <pre><code>{{ item.code }}</code></pre>
      </section>
    </main>
  </div>
</template>
