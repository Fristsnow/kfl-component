import { nativeHelpers, px } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SpinnerConfig } from './types'

export function renderSpinner<N>(node: SpinnerConfig, runtime: NativeRuntime<N>): N {
  const { el, text } = nativeHelpers(runtime)
  return el('span', { class: 'kfl-ui-spinner', role: 'status' },
          el('span', { class: 'kfl-ui-spinner-ring', 'aria-hidden': 'true', style: { '--kfl-spinner-size': px(node.size, 18, 80) } }),
          text('span', node.label ?? '加载中'))
}
