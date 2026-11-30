import type { NativeSchemaNodeBase, Tone } from '../../shared/native'

export type TagConfig = NativeSchemaNodeBase<'tag'> & { label: string; tone?: Tone; closable?: boolean; closeAction?: string }
