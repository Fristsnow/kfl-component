import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type TransferConfig = NativeSchemaNodeBase<'transfer'> & { label: string; options: readonly Option[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string }
