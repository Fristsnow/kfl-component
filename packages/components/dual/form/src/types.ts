export type FormValue = string | number | boolean

export type FormValues = Record<string, FormValue>

export interface FormField {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox'
  required?: boolean
  disabled?: boolean
  options?: readonly { label: string; value: string }[]
}

export interface FormProps {
  className?: string
  fields: readonly FormField[]
  values: FormValues
  onValuesChange: (values: FormValues) => void
  onSubmit: (values: FormValues) => void
  submitText?: string
}
