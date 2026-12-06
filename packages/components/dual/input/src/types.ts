import type { NativeSchemaNodeBase } from '../../shared/native'

export type InputConfig = NativeSchemaNodeBase<'input'> & { label: string; value?: string; defaultValue?: string; inputType?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'; placeholder?: string; maxLength?: number; disabled?: boolean; changeAction?: string }
