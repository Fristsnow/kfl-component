import { nativeHelpers, px } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { FlexConfig } from './types'

export function renderFlex<N>(node: FlexConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-flex', style: {
          gap: px(node.gap, 12), flexDirection: node.direction ?? 'row', flexWrap: node.wrap ? 'wrap' : 'nowrap',
          justifyContent: node.justify === 'between' ? 'space-between' : node.justify, alignItems: node.align,
        } }, ...node.children.map((child, index) => el('div', { key: index }, content(child, String(index)))))
}
