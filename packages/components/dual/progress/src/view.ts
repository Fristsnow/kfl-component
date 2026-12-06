import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { ProgressConfig } from './types'

export function renderProgress<N>(node: ProgressConfig, runtime: NativeRuntime<N>): N {
  const { el, tone, text } = nativeHelpers(runtime)
  const max = bounded(node.max, 100, 1, Number.MAX_SAFE_INTEGER)
  const value = bounded(node.value, 0, 0, max)
  return el('div', { class: 'kfl-ui-progress ' + tone(node.tone ?? 'info') },
    el('progress', { value, max, 'aria-label': node.label ?? '进度' }),
    node.showValue === false ? undefined : text('span', Math.round(value / max * 100) + '%'))
}
