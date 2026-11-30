import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { StatisticConfig } from './types'

export function renderStatistic<N>(node: StatisticConfig, runtime: NativeRuntime<N>): N {
  const { el, text } = nativeHelpers(runtime)
  const formatted = typeof node.value === 'number' && node.precision !== undefined
    ? node.value.toFixed(Math.floor(bounded(node.precision, 0, 0, 20))) : String(node.value)
  return el('dl', { class: 'kfl-ui-statistic' }, text('dt', node.label),
    text('dd', (node.prefix ?? '') + formatted + (node.suffix ?? '')))
}
