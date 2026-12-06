import type { SchemaNodeBase } from '../../shared/native'

export type ButtonSchemaConfig = SchemaNodeBase<'button'> & { label: string; action: string; disabled?: boolean; disabledFrom?: string }
