import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { DividerConfig } from './types'

export function renderDivider<N>(node: DividerConfig, runtime: NativeRuntime<N>): N {
  const { el, text } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-divider kfl-ui-divider-' + (node.align ?? 'center'), role: 'separator', 'aria-label': node.label },
          node.label ? text('span', node.label) : undefined)
}
