import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { BadgeConfig } from './types'

export function renderBadge<N>(node: BadgeConfig, runtime: NativeRuntime<N>): N {
  const { el, content, text, tone } = nativeHelpers(runtime)
  const value = typeof node.value === 'number' && node.max !== undefined && node.value > node.max ? node.max + '+' : node.value
  return el('div', { class: 'kfl-ui-badge-wrap' }, content(node.children),
    node.dot || value !== undefined ? text('span', node.dot ? '' : value!, {
      class: 'kfl-ui-badge ' + tone(node.tone ?? 'danger') + (node.dot ? ' kfl-ui-badge-dot' : ''),
      role: 'status', 'aria-label': node.label,
    }) : undefined)
}
