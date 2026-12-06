import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type SplitterConfig = NativeSchemaNodeBase<'splitter'> & { label: string; first: SchemaContent; second: SchemaContent; value?: number; defaultValue?: number; min?: number; max?: number; vertical?: boolean; changeAction?: string }
