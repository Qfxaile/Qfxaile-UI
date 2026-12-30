import {
  TextCursorInput,
  MousePointerClick,
  Tag,
  PanelTop,
  Inbox,
  Info,
  Box,
  SquareCheck,
  FileUp,
  ListFilter,
  AlignLeft,
} from '@lucide/vue'
import type { Guide } from './guide'

/** 同名文件同时提供示例、导航和源码。 */
const examples = import.meta.glob<Guide>('../examples/Q*.vue', { eager: true })
const sources = import.meta.glob<string>('../examples/Q*.vue', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const icons = new Map([
  ['QInput', TextCursorInput],
  ['QSelect', ListFilter],
  ['QTextarea', AlignLeft],
  ['QCheckbox', SquareCheck],
  ['QFileInput', FileUp],
  ['QButton', MousePointerClick],
  ['QBadge', Tag],
  ['QPageHeader', PanelTop],
  ['QAlert', Info],
  ['QEmptyState', Inbox],
])

const order = Array.from(icons.keys())
export const guides = Object.entries(examples)
  .map(([path, guide]) => {
    const name = path.slice('../examples/'.length, -4)
    const pages = guide.variants.map((variant) => ({ ...variant, href: `#/${name}/${variant.id}` }))
    return { ...guide, name, icon: icons.get(name) ?? Box, source: sources[path], pages }
  })
  .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))

export type ComponentGuide = (typeof guides)[number]
export const startHref = '#/start'
export const homeHref = '#/QInput/text'

/** 左侧目录、搜索和右侧预览共用同一个页面索引。 */
export const pages = guides.flatMap((guide) => guide.pages.map((variant) => ({ guide, variant })))
