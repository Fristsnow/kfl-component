import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SliderConfig } from './types'

export function renderSlider<N>(node: SliderConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, change } = nativeHelpers(runtime)
  const min = Number.isFinite(node.min) ? node.min! : 0
  const max = Math.max(min, Number.isFinite(node.max) ? node.max! : 100)
  const value = bounded(node.value ?? (read() as number | undefined) ?? node.defaultValue, min, min, max)
  return el('label', { class: 'kfl-ui-slider' }, text('span', node.label), text('output', value),
    el('input', { type: 'range', min, max, value, step: node.step && node.step > 0 ? node.step : 1, disabled: node.disabled,
      onInput: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).valueAsNumber, node.value !== undefined) }))
}
