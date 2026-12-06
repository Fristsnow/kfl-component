import type { NativeSchemaNodeBase } from '../../shared/native'

export type TimePickerConfig = NativeSchemaNodeBase<'timePicker'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; disabled?: boolean; changeAction?: string }
