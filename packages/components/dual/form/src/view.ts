import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { FormValue, FormProps } from './types'

export function createFormView<N>({ id, el }: View<N>) {
  const prefix = id()
  return (props: FormProps) => el('form', {
    'data-kfl-component': 'form', class: joinClassNames('kfl-dual-form', props.className), 'data-kfl-part': 'form',
    onSubmit: (event: Event) => {
      event.preventDefault()
      props.onSubmit({ ...props.values })
    },
  }, props.fields.map(field => {
    const inputId = prefix + '-' + field.name
    const value = props.values[field.name]
    const type = field.type ?? 'text'
    const update = (event: Event) => {
      const input = event.currentTarget as HTMLInputElement
      let next: FormValue = input.value
      if (type === 'checkbox') next = input.checked
      if (type === 'number' && input.value !== '') next = input.valueAsNumber
      props.onValuesChange({ ...props.values, [field.name]: next })
    }
    const attrs = { 'data-kfl-part': 'form-control', id: inputId, name: field.name, required: field.required, disabled: field.disabled, onFieldChange: update }
    const textValue = typeof value === 'boolean' ? '' : value ?? ''
    let control: N
    if (type === 'select') {
      control = el('select', { ...attrs, value: textValue },
        el('option', { value: '', disabled: field.required }, '请选择'),
        field.options?.map(option => el('option', { key: option.value, value: option.value }, option.label)))
    } else if (type === 'textarea') {
      control = el('textarea', { ...attrs, value: textValue })
    } else if (type === 'checkbox') {
      control = el('input', { ...attrs, type, checked: value === true })
    } else {
      control = el('input', { ...attrs, type, value: textValue })
    }
    return el('div', { key: field.name, class: type === 'checkbox' ? 'kfl-dual-check' : 'kfl-dual-field' },
      el('label', { for: inputId }, field.label), control)
  }), el('button', { class: 'kfl-dual-button', type: 'submit' }, props.submitText ?? '提交'))
}
