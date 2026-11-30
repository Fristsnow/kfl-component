import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type MessageConfig = NativeSchemaNodeBase<'message'> & { title: string; content?: SchemaContent; tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; closable?: boolean; closeAction?: string }
