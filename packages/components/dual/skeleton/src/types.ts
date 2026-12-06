import type { NativeSchemaNodeBase } from '../../shared/native'

export type SkeletonConfig = NativeSchemaNodeBase<'skeleton'> & { lines?: number; label?: string; avatar?: boolean }
