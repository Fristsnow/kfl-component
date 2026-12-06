import type { SchemaNodeBase } from '../../shared/native'

export type TextSchemaConfig = SchemaNodeBase<'text'> & { text: string; bind?: string }
