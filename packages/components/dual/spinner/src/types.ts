import type { NativeSchemaNodeBase } from '../../shared/native'

export type SpinnerConfig = NativeSchemaNodeBase<'spinner'> & { label?: string; size?: number }
