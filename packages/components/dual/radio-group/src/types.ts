import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type RadioGroupConfig = NativeSchemaNodeBase<'radioGroup'> & { label: string; options: readonly Option[]; value?: string; defaultValue?: string; changeAction?: string }
