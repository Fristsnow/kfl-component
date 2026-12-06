import type { NativeSchemaNodeBase } from '../../shared/native'

export type BacktopConfig = NativeSchemaNodeBase<'backtop'> & { label?: string; targetId?: string }
