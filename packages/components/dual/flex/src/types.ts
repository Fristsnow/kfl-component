import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type FlexConfig = NativeSchemaNodeBase<'flex'> & { children: readonly SchemaContent[]; gap?: number; direction?: 'row' | 'column'; wrap?: boolean; justify?: 'start' | 'center' | 'end' | 'between'; align?: 'start' | 'center' | 'end' | 'stretch' }
