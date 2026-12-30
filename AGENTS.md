# Qfxaile UI 开发约定

开发、修改或评审组件前，阅读[组件开发技能](.agents/skills/qfxaile-ui-development/SKILL.md)。

- 使用 Bun 管理依赖和脚本，提交依赖变动对应的 bun.lock。组件采用 Vue 3、TypeScript 和单文件组件。
- TypeScript 中统一用中文 JSDoc（/** … */）说明公开组件契约及关键逻辑。HTML 模板和 CSS 分别用各自原生的注释语法。注释解释行为或约束，避免逐行复述。
- 用仓库的 Prettier 规则格式化。交付前运行 bun run verify，格式检查、库和文档的 TypeScript 检查、示例检查及两套构建均须通过。修复诊断根因，禁止用忽略指令或放宽 strict 掩盖问题。
- 新增或修改组件时，同步新增或更新 site/examples/ 中的同名可运行示例，并打开文档页验证本次涉及的行为。示例源码随页面展示。
- 示例和文档是公开内容。只使用合成数据，提交前核对改动范围，避免加入本机路径、凭据或个人数据。
