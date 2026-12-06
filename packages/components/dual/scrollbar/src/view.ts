import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { ScrollbarConfig } from './types'

export function renderScrollbar<N>(node: ScrollbarConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-scrollbar', role: 'region', 'aria-label': node.label, tabindex: 0,
          style: { maxHeight: (Number.isFinite(node.height) ? Math.max(48, node.height!) : 180) + 'px' } }, content(node.children))
}
