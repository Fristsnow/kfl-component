import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { BacktopConfig } from './types'

export function renderBacktop<N>(node: BacktopConfig, runtime: NativeRuntime<N>): N {
  const { button } = nativeHelpers(runtime)
  return button(node.label ?? '返回顶部', { class: 'kfl-ui-action',
          onClick: () => {
            const target = node.targetId ? document.getElementById(node.targetId) : window
            target?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
          } })
}
