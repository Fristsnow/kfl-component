import type { NativeSchemaNodeBase } from '../../shared/native'

export type DividerConfig = NativeSchemaNodeBase<'divider'> & { label?: string; align?: 'start' | 'center' | 'end' }
