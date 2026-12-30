---
name: qfxaile-ui-development
description: 在 Qfxaile UI 中新增、修改或评审 Vue 组件，维护公开接口、中文注释、可运行文档示例并完成格式和类型检查。
---

# Qfxaile UI 组件开发

1. 从 src/index.ts 确认公开入口，阅读组件及 site/examples/ 中的同名示例。确定这次影响的 props、事件、插槽、双向绑定和主题变量。
2. 组件放在 src/QName.vue，公开组件从 src/index.ts 导出。复用 src/theme.css 中的主题变量，为公开 props、事件、插槽等注明有意义的取值语义、默认行为和约束。TypeScript 注释统一使用中文 JSDoc，多行用星号对齐。需要解释的内部逻辑同样使用 JSDoc，说明原因、边界或错误处理。
3. 在 site/examples/QName.vue 同步维护示例。普通 TypeScript script 块导出 title 和 description，script setup 从 ../../src 导入实际组件。覆盖此次新增或改变的状态与交互，有多个用法时在同一示例中展示。文档页自动发现该文件并展示示例与源码。
4. 运行 bun run site:dev 打开文档页面，确认保存后示例出现或更新，并实际操作本次改动的控件。交互组件根据改动核对键盘、焦点、禁用和错误状态。
5. 运行 bun run format，再运行 bun run verify。修复全部格式与 TypeScript 诊断并重新验证。交付时列明修改的组件、更新的示例和实际检查结果。

JSDoc 示例：

```ts
/**
 * 按钮正在处理操作时禁用，避免重复提交。
 * 默认值为 false。
 */
busy?: boolean
```
