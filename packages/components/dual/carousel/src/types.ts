import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type CarouselConfig = NativeSchemaNodeBase<'carousel'> & { label: string; items: readonly { id: string; label: string; content: SchemaContent }[]; index?: number; defaultIndex?: number; loop?: boolean; changeAction?: string }
