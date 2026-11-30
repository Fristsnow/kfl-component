import { nativeHelpers } from './native'
import type { NativeRuntime } from './native'
import type { SegmentedConfig } from '../segmented/src/types'
import type { RadioGroupConfig } from '../radio-group/src/types'

export function renderRadioChoice<N>(node: SegmentedConfig | RadioGroupConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, id, change } = nativeHelpers(runtime)
  const value = node.value ?? (read() as string | undefined) ?? node.defaultValue ?? node.options.find(option => !option.disabled)?.value
  return el('fieldset', { class: 'kfl-ui-choice kfl-ui-' + node.type }, text('legend', node.label),
    ...node.options.map(option => el('label', { key: option.value },
      el('input', { type: 'radio', name: id, value: option.value, checked: value === option.value, disabled: option.disabled,
        onChange: () => change(node.changeAction, option.value, node.value !== undefined) }),
      text('span', option.label))))
}
