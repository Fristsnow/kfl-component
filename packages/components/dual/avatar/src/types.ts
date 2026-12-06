import type { NativeSchemaNodeBase } from '../../shared/native'

export type AvatarConfig = NativeSchemaNodeBase<'avatar'> & { name: string; src?: string; size?: number; shape?: 'circle' | 'square' }
