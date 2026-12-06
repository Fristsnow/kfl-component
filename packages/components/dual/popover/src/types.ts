import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type PopoverConfig = NativeSchemaNodeBase<'popover'> & { label: string; title?: string; children: SchemaContent }
