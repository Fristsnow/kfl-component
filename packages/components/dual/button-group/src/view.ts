import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { ButtonGroupConfig } from './types'

export function renderButtonGroup<N>(node: ButtonGroupConfig, runtime: NativeRuntime<N>): N {
  const { el, content } = nativeHelpers(runtime)
  return el('div', { class: 'kfl-ui-button-group' + (node.vertical ? ' kfl-ui-button-group-vertical' : ''), role: 'group', 'aria-label': node.label },
    ...node.children.map((child, index) => content(child, String(index))))
}
