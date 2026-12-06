import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type EmptyConfig = NativeSchemaNodeBase<'empty'> & { title?: string; description?: string; children?: SchemaContent }
