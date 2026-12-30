import { writeFile } from 'node:fs/promises'

/** 样式入口仅供副作用导入，单独声明以支持严格的 TypeScript 检查。 */
await writeFile(new URL('../dist/style.css.d.ts', import.meta.url), 'export {};\n')
