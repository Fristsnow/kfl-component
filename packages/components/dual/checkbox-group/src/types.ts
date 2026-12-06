import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type CheckboxGroupConfig = NativeSchemaNodeBase<'checkboxGroup'> & { label: string; options: readonly Option[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string }
