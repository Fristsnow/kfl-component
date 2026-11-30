import type { SchemaNodeBase } from '../../shared/native'

export type AsyncButtonSchemaConfig = SchemaNodeBase<'asyncButton'> & {
  action: string
  errorAction?: string
  label: string
  disabled?: boolean
  disabledFrom?: string
  pendingText?: string
  errorText?: string
}
