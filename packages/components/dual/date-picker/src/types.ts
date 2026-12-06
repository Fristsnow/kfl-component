import type { NativeSchemaNodeBase } from '../../shared/native'

export type DatePickerConfig = NativeSchemaNodeBase<'datePicker'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; disabled?: boolean; changeAction?: string }
