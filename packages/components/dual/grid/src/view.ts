import { nativeHelpers, px } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { GridConfig } from './types'

export function renderGrid<N>(node: GridConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-grid', style: { gap: px(node.gap, 16), '--kfl-grid-min': px(node.minWidth, 220) } },
          ...node.children.map((child, index) => el('div', { key: index }, content(child, String(index)))))
}
