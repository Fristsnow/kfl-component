import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type AffixConfig = NativeSchemaNodeBase<'affix'> & { children: SchemaContent; offset?: number }
