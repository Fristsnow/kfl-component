import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type DescriptionsConfig = NativeSchemaNodeBase<'descriptions'> & { label: string; items: readonly { label: string; content: SchemaContent }[]; columns?: number }
