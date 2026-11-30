import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { AnchorConfig } from './types'

export function renderAnchor<N>(node: AnchorConfig, runtime: NativeRuntime<N>): N {
  const { el, text } = nativeHelpers(runtime)
  return el('nav', { 'aria-label': node.label ?? '页内导航' }, el('ul', { class: 'kfl-ui-anchor' },
          ...node.items.map(item => el('li', { key: item.id }, text('a', item.label, { href: '#' + encodeURIComponent(item.id) })))))
}
