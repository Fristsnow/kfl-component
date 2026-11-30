import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { AffixConfig } from './types'

export function renderAffix<N>(node: AffixConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-affix', style: { top: (Number.isFinite(node.offset) ? node.offset : 0) + 'px' } }, content(node.children))
}
