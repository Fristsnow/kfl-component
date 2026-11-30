import { nativeHelpers } from './native'
import type { NativeRuntime } from './native'
import type { InputConfig } from '../input/src/types'
import type { TextareaConfig } from '../textarea/src/types'
import type { AutocompleteConfig } from '../autocomplete/src/types'
import type { InputNumberConfig } from '../input-number/src/types'
import type { DatePickerConfig } from '../date-picker/src/types'
import type { DateTimePickerConfig } from '../date-time-picker/src/types'
import type { TimePickerConfig } from '../time-picker/src/types'
import type { ColorPickerConfig } from '../color-picker/src/types'

export function renderBrowserField<N>(node: InputConfig | TextareaConfig | AutocompleteConfig | InputNumberConfig | DatePickerConfig | DateTimePickerConfig | TimePickerConfig | ColorPickerConfig, runtime: NativeRuntime<N>): N {
  const { read, change, el, id, text } = nativeHelpers(runtime)
  const isNumber = node.type === 'inputNumber'
  const type = node.type === 'datePicker' ? 'date' : node.type === 'timePicker' ? 'time'
    : node.type === 'dateTimePicker' ? 'datetime-local' : node.type === 'colorPicker' ? 'color'
      : isNumber ? 'number' : node.type === 'input' ? node.inputType ?? 'text' : 'text'
  const value = node.value ?? read() ?? node.defaultValue ?? (type === 'color' ? '#216e53' : '')
  const update = (event: Event) => {
    const input = event.currentTarget as HTMLInputElement
    const next = isNumber && input.value !== '' ? input.valueAsNumber : input.value
    change(node.changeAction, next, node.value !== undefined)
  }
  const inputAttrs = {
    id, disabled: node.disabled, value, onInput: update,
    placeholder: 'placeholder' in node ? node.placeholder : undefined,
    maxlength: 'maxLength' in node ? node.maxLength : undefined,
    min: 'min' in node ? node.min : undefined, max: 'max' in node ? node.max : undefined,
    step: isNumber ? node.step ?? 'any' : undefined,
  }
  const input = node.type === 'textarea' ? el('textarea', { ...inputAttrs, rows: node.rows ?? 3 })
    : el('input', { ...inputAttrs, type, list: node.type === 'autocomplete' ? id + '-options' : undefined })
  return el('div', { class: 'kfl-ui-field' }, text('label', node.label, { for: id }), input,
    node.type === 'autocomplete' ? el('datalist', { id: id + '-options' },
      ...node.options.filter(option => !option.disabled).map(option =>
        text('option', option.label, { key: option.value, value: option.value }))) : undefined)
}
