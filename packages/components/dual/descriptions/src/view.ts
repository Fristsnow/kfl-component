import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { DescriptionsConfig } from './types'

export function renderDescriptions<N>(node: DescriptionsConfig, runtime: NativeRuntime<N>): N {
  const { el, text, content } = nativeHelpers(runtime)
  const columns = Math.floor(Math.min(6, Math.max(1, Number.isFinite(node.columns) ? node.columns! : 2)))
  return el('dl', { class: 'kfl-ui-descriptions', 'aria-label': node.label, style: { '--kfl-description-cols': columns } },
    ...node.items.map((item, index) => el('div', { key: index }, text('dt', item.label), el('dd', {}, content(item.content, String(index))))))
}
