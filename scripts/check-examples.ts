import { readdir } from 'node:fs/promises'

const componentNames = (await readdir(new URL('../src/components/', import.meta.url))).filter(
  isComponent,
)
const exampleNames = (await readdir(new URL('../site/examples/', import.meta.url))).filter(
  isComponent,
)

function isComponent(name: string) {
  return /^Q[A-Z]\w*\.vue$/.test(name)
}

const missing = componentNames.filter((name) => !exampleNames.includes(name))
const orphaned = exampleNames.filter((name) => !componentNames.includes(name))
if (missing.length || orphaned.length) {
  if (missing.length) console.error('缺少同名页面示例', missing.join(', '))
  if (orphaned.length) console.error('示例缺少对应组件', orphaned.join(', '))
  process.exitCode = 1
} else {
  console.log('组件示例检查通过', componentNames.length)
}
