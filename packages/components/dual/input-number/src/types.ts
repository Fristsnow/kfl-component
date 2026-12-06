import type { NativeSchemaNodeBase } from '../../shared/native'

export type InputNumberConfig = NativeSchemaNodeBase<'inputNumber'> & { label: string; value?: number | ''; defaultValue?: number | ''; min?: number; max?: number; step?: number; disabled?: boolean; changeAction?: string }
