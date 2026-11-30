import type { NativeSchemaNodeBase, Tone } from '../../shared/native'

export type ProgressConfig = NativeSchemaNodeBase<'progress'> & { value: number; max?: number; label?: string; tone?: Tone; showValue?: boolean }
