import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { ListConfig } from './types'

export function renderList<N>(node: ListConfig, runtime: NativeRuntime<N>): N {
  const { el, text, content } = nativeHelpers(runtime)
  return el('ul', { class: 'kfl-ui-list', 'aria-label': node.label },
          ...(node.items.length ? node.items.map(item => el('li', { key: item.id },
            text('strong', item.title), item.description ? text('p', item.description) : undefined, content(item.content, item.id)))
            : [text('li', node.emptyText ?? '暂无数据')]))
}
