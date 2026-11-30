import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type TooltipConfig = NativeSchemaNodeBase<'tooltip'> & { text: string; children: SchemaContent }
