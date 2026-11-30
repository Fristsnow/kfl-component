import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { WatermarkConfig } from './types'

export function renderWatermark<N>(node: WatermarkConfig, runtime: NativeRuntime<N>): N {
  const { el, content, text } = nativeHelpers(runtime)
  const opacity = Number.isFinite(node.opacity) ? Math.min(1, Math.max(0, node.opacity!)) : 0.16
  return el('div', { class: 'kfl-ui-watermark' }, content(node.children),
    el('div', { class: 'kfl-ui-watermark-layer', 'aria-hidden': 'true', style: { opacity } },
      ...Array.from({ length: 24 }, (_, index) => text('span', node.text, { key: index }))))
}
