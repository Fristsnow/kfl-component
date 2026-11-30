import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type WatermarkConfig = NativeSchemaNodeBase<'watermark'> & { text: string; opacity?: number; children: SchemaContent }
