import { nativeHelpers, safeHref, px } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { AvatarConfig } from './types'

export function renderAvatar<N>(node: AvatarConfig, runtime: NativeRuntime<N>): N {
  const { el, text, read, write } = nativeHelpers(runtime)
  const source = safeHref(node.src)
  return el('span', { class: 'kfl-ui-avatar kfl-ui-avatar-' + (node.shape ?? 'circle'),
    role: 'img', 'aria-label': node.name, style: { '--kfl-avatar-size': px(node.size, 40, 160) } },
    text('span', Array.from(node.name.trim()).slice(0, 2).join(''), { 'aria-hidden': 'true' }),
    source && read() !== source ? el('img', { src: source, alt: '', onError: () => write(source) }) : undefined)
}
