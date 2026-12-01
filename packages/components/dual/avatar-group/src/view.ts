import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { AvatarGroupConfig } from './types'

export function renderAvatarGroup<N>(node: AvatarGroupConfig, runtime: NativeRuntime<N>): N {
  const { el, text, content } = nativeHelpers(runtime)
  const max = Number.isFinite(node.max) ? Math.max(0, Math.floor(node.max!)) : node.children.length
  const remaining = node.children.length - max
  return el('div', { class: 'kfl-ui-avatar-group', role: 'group', 'aria-label': node.label },
    ...node.children.slice(0, max).map((child, index) => content(child, String(index))),
    remaining > 0 ? text('span', '+' + remaining, { class: 'kfl-ui-avatar-overflow', 'aria-label': '还有 ' + remaining + ' 位成员' }) : undefined)
}
