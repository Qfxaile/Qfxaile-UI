# Qfxaile UI

供个人项目共用的 Vue 3.5+ 和 TypeScript 组件库。包名为 `@qfxaile/ui`。可通过 `--qfx-*` CSS 变量调整主题。

## 目录结构

| 路径               | 职责                                         |
| ------------------ | -------------------------------------------- |
| `src/components/`  | 公开组件及各自的样式，由 `src/index.ts` 导出 |
| `src/theme.css`    | 主题变量和跨组件共用的样式                   |
| `site/pages/`      | 快速开始与组件用法详情                       |
| `site/components/` | 文档导航、搜索、预览、代码展示和参数表       |
| `site/examples/`   | 与公开组件同名的交互示例及用法数据           |
| `site/docs/`       | 示例契约、代码生成和目录索引                 |
| `site/styles/`     | 文档站主题、布局与共享样式                   |
| `scripts/`         | 示例检查和构建辅助脚本                       |

## 开发

用 fnm 选择仓库 `.node-version` 中的版本，然后执行：

```sh
bun install --frozen-lockfile
bun run check
bun pm pack
```

构建会生成 ESM、组件类型声明和独立样式。Vue 由使用方提供。

## 在 Vue 项目使用

安装时把下面的 `COMMIT_SHA` 换成要使用的提交 SHA。提交应用的依赖锁文件以复现构建。

```sh
bun add --exact @qfxaile/ui@git+https://github.com/Qfxaile/Qfxaile-UI.git#COMMIT_SHA
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { QButton, QInput, QPageHeader } from '@qfxaile/ui'
import '@qfxaile/ui/style.css'

const query = ref('')
</script>

<template>
  <QPageHeader title="搜索" />
  <label for="query">关键词</label>
  <QInput id="query" v-model="query" type="search" />
  <QButton variant="primary" @click="query = ''">清空</QButton>
</template>
```

| 组件          | 用法                                                                           |
| ------------- | ------------------------------------------------------------------------------ |
| `QButton`     | 通过默认插槽设置文字，支持 `type`、`variant`、`size`、`disabled` 和 `busy`。   |
| `QInput`      | 通过 `v-model` 绑定字符串。用原生 `label` 为输入框命名，错误时设置 `invalid`。 |
| `QBadge`      | 通过默认插槽提供状态文字。                                                     |
| `QAlert`      | 提供操作反馈，紧急消息可设置 `urgent`。                                        |
| `QEmptyState` | 支持标题、描述和默认插槽中的页面操作。                                         |
| `QPageHeader` | 支持标题、描述和 `actions` 插槽。                                              |

新增表单控件包括 QSelect、QTextarea、QCheckbox 和 QFileInput，支持原生表单命名、必填、禁用和重置。文件选择通过原生 change 事件提供 FileList，使用 hint 显示业务约束说明。

下拉选单在支持 appearance: base-select 的浏览器中展示带分组、选中标记的定制弹层。组件内的图标由本地 SVG 和 CSS 提供，部署页面的图片策略需允许 data: 图片。

`QBadge` 和 `QAlert` 的 `tone` 支持 `neutral`、`success`、`warning` 和 `danger`。

## 组件文档

运行 `bun run site:dev` 预览，运行 `bun run site:check` 和 `bun run site:build` 检查并生成静态站点。GitHub Actions 将站点发布到 [GitHub Pages](https://qfxaile.github.io/Qfxaile-UI/)。

## 贡献组件

参阅 [AI 开发约定](AGENTS.md) 和 [组件开发技能](.agents/skills/qfxaile-ui-development/SKILL.md)。在 site/examples/ 新建或更新同名示例后，开发服务器会更新组件文档。提交前运行 bun run format 和 bun run verify。
