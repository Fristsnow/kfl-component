import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type SelectConfig = NativeSchemaNodeBase<'select'> & { label: string; options: readonly Option[]; value?: string | readonly string[]; defaultValue?: string | readonly string[]; multiple?: boolean; disabled?: boolean; changeAction?: string }
