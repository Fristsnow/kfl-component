import type { NativeSchemaNodeBase } from '../../shared/native'

export type RateConfig = NativeSchemaNodeBase<'rate'> & { label: string; max?: number; value?: number; defaultValue?: number; disabled?: boolean; changeAction?: string }
