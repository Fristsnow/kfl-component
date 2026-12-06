import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type AutocompleteConfig = NativeSchemaNodeBase<'autocomplete'> & { label: string; options: readonly Option[]; value?: string; defaultValue?: string; placeholder?: string; disabled?: boolean; changeAction?: string }
