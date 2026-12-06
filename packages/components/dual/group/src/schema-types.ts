import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaNode } from '../../schema'

export type GroupSchemaConfig = SchemaNodeBase<'group'> & { children: readonly SchemaNode[]; layout?: 'stack' | 'inline' }
