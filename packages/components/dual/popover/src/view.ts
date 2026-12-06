import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { PopoverConfig } from './types'

export function renderPopover<N>(node: PopoverConfig, runtime: NativeRuntime<N>): N {
  const { el, text, content } = nativeHelpers(runtime)
  return el('details', { class: 'kfl-ui-popover' }, text('summary', node.label),
          el('div', { class: 'kfl-ui-popover-content' }, node.title ? text('strong', node.title) : undefined, content(node.children)))
}
