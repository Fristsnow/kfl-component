import type { NativeSchemaNodeBase } from '../../shared/native'

export type SliderConfig = NativeSchemaNodeBase<'slider'> & { label: string; min?: number; max?: number; step?: number; defaultValue?: number; value?: number; disabled?: boolean; changeAction?: string }
