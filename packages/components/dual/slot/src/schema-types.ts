import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type SlotSchemaConfig = SchemaNodeBase<'slot'> & { name: string; fallback?: SchemaContent }
