import { nativeHelpers } from './native'
import type { NativeRuntime } from './native'
import type { EmptyConfig } from '../empty/src/types'
import type { ResultConfig } from '../result/src/types'

export function renderResultMessage<N>(node: EmptyConfig | ResultConfig, runtime: NativeRuntime<N>): N {
  const { el, tone, text, content } = nativeHelpers(runtime)
  return el('section', { class: 'kfl-ui-result ' + tone(node.type === 'empty' ? 'neutral' : node.tone) },
          text('h3', node.title ?? '暂无内容'),
          node.description ? text('p', node.description) : undefined, content(node.children))
}
