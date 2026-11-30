import type { NativeSchemaNodeBase } from '../../shared/native'

export type TextareaConfig = NativeSchemaNodeBase<'textarea'> & { label: string; value?: string; defaultValue?: string; placeholder?: string; rows?: number; maxLength?: number; disabled?: boolean; changeAction?: string }
