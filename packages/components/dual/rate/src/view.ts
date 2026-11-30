import { nativeHelpers, bounded } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { RateConfig } from './types'

export function renderRate<N>(node: RateConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, id, change } = nativeHelpers(runtime)
  const max = Math.floor(bounded(node.max, 5, 1, 10))
  const value = Math.floor(bounded(node.value ?? (read() as number | undefined) ?? node.defaultValue, 0, 0, max))
  return el('fieldset', { class: 'kfl-ui-choice kfl-ui-rate' }, text('legend', node.label),
    ...Array.from({ length: max }, (_, index) => el('label', { key: index },
      el('input', { type: 'radio', name: id, 'aria-label': (index + 1) + ' 星', checked: index + 1 === value, disabled: node.disabled,
        onChange: () => change(node.changeAction, index + 1, node.value !== undefined) }),
      text('span', '★', { 'aria-hidden': 'true', 'data-filled': index < value ? 'true' : undefined }))))
}
