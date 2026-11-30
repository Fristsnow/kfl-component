import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type WaterfallSchemaConfig = SchemaNodeBase<'waterfall'> & { minColumnWidth?: number; gap?: number; children?: SchemaContent; loadAction?: string; pageSize?: number; itemSlot?: string; loadText?: string; pendingText?: string; endText?: string; errorText?: string }
