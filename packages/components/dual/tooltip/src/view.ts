import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { TooltipConfig } from './types'

export function renderTooltip<N>(node: TooltipConfig, runtime: NativeRuntime<N>): N {
  const { el, id, content, text } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-tooltip', tabindex: 0, 'aria-describedby': id },
          content(node.children), text('span', node.text, { id, role: 'tooltip' }))
}
