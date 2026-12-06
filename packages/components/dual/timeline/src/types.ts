import type { NativeSchemaNodeBase, Tone } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type TimelineConfig = NativeSchemaNodeBase<'timeline'> & { items: readonly { title: string; time?: string; tone?: Tone; content?: SchemaContent }[]; reverse?: boolean }
