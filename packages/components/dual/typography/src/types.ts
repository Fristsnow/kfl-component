import type { NativeSchemaNodeBase, Tone } from '../../shared/native'

export type TypographyConfig = NativeSchemaNodeBase<'typography'> & { text: string; as?: 'p' | 'h2' | 'h3' | 'strong' | 'small' | 'code'; tone?: Tone }
