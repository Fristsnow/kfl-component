import { nativeHelpers } from './native'
import type { NativeRuntime } from './native'
import type { MessageConfig } from '../message/src/types'
import type { NotificationConfig } from '../notification/src/types'

export function renderNotice<N>(node: MessageConfig | NotificationConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, content, button, change } = nativeHelpers(runtime)
  return read() === false ? el('span', { hidden: true })
          : el('aside', { class: 'kfl-ui-notice kfl-ui-' + node.type + ' kfl-tone-' + (node.tone ?? 'info'),
            role: node.tone === 'danger' ? 'alert' : 'status' },
            el('div', {}, text('strong', node.title), content(node.content)),
            node.closable === false ? undefined : button('×', { class: 'kfl-ui-icon-button', 'aria-label': '关闭',
              onClick: () => change(node.closeAction, false) }))
}
