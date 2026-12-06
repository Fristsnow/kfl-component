import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type SpaceConfig = NativeSchemaNodeBase<'space'> & { children: readonly SchemaContent[]; gap?: number; vertical?: boolean; wrap?: boolean }
