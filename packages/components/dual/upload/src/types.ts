import type { NativeSchemaNodeBase } from '../../shared/native'

export type UploadConfig = NativeSchemaNodeBase<'upload'> & { label: string; accept?: string; multiple?: boolean; disabled?: boolean; changeAction?: string }
