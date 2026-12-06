import type { NativeSchemaNodeBase, Tone } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type ResultConfig = NativeSchemaNodeBase<'result'> & { title: string; description?: string; tone?: Tone; children?: SchemaContent }
