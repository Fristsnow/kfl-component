import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CheckboxGroupConfig } from './types'

export function renderCheckboxGroup<N>(node: CheckboxGroupConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, change } = nativeHelpers(runtime)
  const values = node.value ?? (read() as readonly string[] | undefined) ?? node.defaultValue ?? []
  return el('fieldset', { class: 'kfl-ui-choice' }, text('legend', node.label),
    ...node.options.map(option => el('label', { key: option.value },
      el('input', { type: 'checkbox', checked: values.includes(option.value), disabled: option.disabled,
        onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).checked
          ? [...values, option.value] : values.filter(value => value !== option.value), node.value !== undefined) }),
      text('span', option.label))))
}
