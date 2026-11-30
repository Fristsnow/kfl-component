import type { NativeSchemaNodeBase } from '../../shared/native'

export type DateTimePickerConfig = NativeSchemaNodeBase<'dateTimePicker'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; disabled?: boolean; changeAction?: string }
