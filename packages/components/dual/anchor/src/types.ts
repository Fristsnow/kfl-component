import type { NativeSchemaNodeBase } from '../../shared/native'

export type AnchorConfig = NativeSchemaNodeBase<'anchor'> & { label?: string; items: readonly { id: string; label: string }[] }
