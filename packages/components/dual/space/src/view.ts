import { nativeHelpers, px } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SpaceConfig } from './types'

export function renderSpace<N>(node: SpaceConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-space', style: {
    gap: px(node.gap, 12), flexDirection: node.vertical ? 'column' : 'row', flexWrap: node.wrap === false ? 'nowrap' : 'wrap',
  } }, ...node.children.map((child, index) => content(child, String(index))))
}
