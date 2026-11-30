import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type ScrollbarConfig = NativeSchemaNodeBase<'scrollbar'> & { label: string; height?: number; children: SchemaContent }
