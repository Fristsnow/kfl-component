import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type CardConfig = NativeSchemaNodeBase<'card'> & { title?: string; subtitle?: string; children: SchemaContent; footer?: SchemaContent; bordered?: boolean }
