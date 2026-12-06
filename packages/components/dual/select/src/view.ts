import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { SelectConfig } from './types'

export function renderSelect<N>(node: SelectConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, change } = nativeHelpers(runtime)
  const value = node.value ?? read() ?? node.defaultValue ?? (node.multiple ? [] : '')
  return el('label', { class: 'kfl-ui-field' }, text('span', node.label),
    el('select', { value, multiple: node.multiple, disabled: node.disabled,
      onChange: (event: Event) => {
        const input = event.currentTarget as HTMLSelectElement
        const next = node.multiple ? Array.from(input.selectedOptions, option => option.value) : input.value
        change(node.changeAction, next, node.value !== undefined)
      } },
    node.multiple ? undefined : text('option', '请选择', { value: '' }),
    ...node.options.map(option => text('option', option.label, { key: option.value, value: option.value, disabled: option.disabled }))))
}
