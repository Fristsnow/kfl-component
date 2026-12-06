import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CardConfig } from './types'

export function renderCard<N>(node: CardConfig, runtime: NativeRuntime<N>): N {
  const { el, text, content } = nativeHelpers(runtime)
  return el('article', { class: 'kfl-ui-card' + (node.bordered === false ? ' kfl-ui-card-flat' : '') },
          node.title || node.subtitle ? el('header', {},
            node.title ? text('h3', node.title) : undefined, node.subtitle ? text('p', node.subtitle) : undefined) : undefined,
          el('div', { class: 'kfl-ui-card-content' }, content(node.children)),
          node.footer !== undefined ? el('footer', {}, content(node.footer, 'footer')) : undefined)
}
