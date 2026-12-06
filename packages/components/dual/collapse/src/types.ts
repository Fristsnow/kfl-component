import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type CollapseConfig = NativeSchemaNodeBase<'collapse'> & { items: readonly { id: string; label: string; content: SchemaContent; disabled?: boolean }[]; defaultOpen?: readonly string[]; accordion?: boolean; changeAction?: string }
