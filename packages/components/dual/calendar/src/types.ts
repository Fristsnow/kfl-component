import type { NativeSchemaNodeBase } from '../../shared/native'

export type CalendarConfig = NativeSchemaNodeBase<'calendar'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; changeAction?: string }
