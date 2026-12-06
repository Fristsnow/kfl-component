import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { IconConfig } from './types'

export function renderIcon<N>(node: IconConfig, runtime: NativeRuntime<N>): N {
  const { text } = nativeHelpers(runtime)
  const glyphs = { check: '✓', close: '×', info: 'ⓘ', warning: '!', add: '+', remove: '−',
    left: '←', right: '→', up: '↑', down: '↓', more: '…' }
  return text('span', glyphs[node.name], { class: 'kfl-ui-icon', role: node.label ? 'img' : undefined,
    'aria-label': node.label, 'aria-hidden': node.label ? undefined : 'true',
    style: { fontSize: Number.isFinite(node.size) ? Math.max(10, node.size!) + 'px' : undefined } })
}
