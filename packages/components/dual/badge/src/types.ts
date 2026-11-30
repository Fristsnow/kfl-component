import type { NativeSchemaNodeBase, Tone } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type BadgeConfig = NativeSchemaNodeBase<'badge'> & { value?: string | number; max?: number; dot?: boolean; tone?: Tone; label?: string; children?: SchemaContent }
