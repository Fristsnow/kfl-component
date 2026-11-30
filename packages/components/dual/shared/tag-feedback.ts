import { nativeHelpers } from './native'
import type { NativeRuntime } from './native'
import type { TagConfig } from '../tag/src/types'
import type { AlertConfig } from '../alert/src/types'

export function renderTagFeedback<N>(node: TagConfig | AlertConfig, runtime: NativeRuntime<N>): N {
  const { read, el, tone, text, content, close } = nativeHelpers(runtime)
  const isTag = node.type === 'tag'
  if (read() === false) return el('span', { hidden: true })
  return el(isTag ? 'span' : 'aside', { class: (isTag ? 'kfl-ui-tag ' : 'kfl-ui-alert ') + tone(node.tone),
    role: isTag ? undefined : node.tone === 'danger' ? 'alert' : 'status' },
  isTag ? text('span', node.label) : el('div', {}, text('strong', node.title), content(node.children)),
  node.closable ? close(node.closeAction) : undefined)
}
