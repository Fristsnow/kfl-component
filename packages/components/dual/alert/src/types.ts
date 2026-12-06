import type { NativeSchemaNodeBase, Tone } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type AlertConfig = NativeSchemaNodeBase<'alert'> & { title: string; children?: SchemaContent; tone?: Tone; closable?: boolean; closeAction?: string }
