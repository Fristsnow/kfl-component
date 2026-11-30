import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type GridConfig = NativeSchemaNodeBase<'grid'> & { children: readonly SchemaContent[]; minWidth?: number; gap?: number }
