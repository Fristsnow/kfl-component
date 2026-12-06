import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type ButtonGroupConfig = NativeSchemaNodeBase<'buttonGroup'> & { label: string; children: readonly SchemaContent[]; vertical?: boolean }
