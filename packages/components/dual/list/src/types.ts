import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type ListConfig = NativeSchemaNodeBase<'list'> & { label: string; items: readonly { id: string; title: string; description?: string; content?: SchemaContent }[]; emptyText?: string }
