import type { SchemaNodeBase } from '../../shared/native'
import type { FormField, FormValues } from './types'

export type FormSchemaConfig = SchemaNodeBase<'form'> & {
  fields: readonly FormField[]
  values?: FormValues
  valuesFrom?: string
  changeAction?: string
  submitAction: string
  submitText?: string
}
