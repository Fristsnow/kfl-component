import type { NativeSchemaNodeBase } from '../../shared/native'

export type StatisticConfig = NativeSchemaNodeBase<'statistic'> & { label: string; value: string | number; precision?: number; prefix?: string; suffix?: string }
