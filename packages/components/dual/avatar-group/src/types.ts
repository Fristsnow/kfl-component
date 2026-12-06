import type { NativeSchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type AvatarGroupConfig = NativeSchemaNodeBase<'avatarGroup'> & { label: string; children: readonly SchemaContent[]; max?: number }
