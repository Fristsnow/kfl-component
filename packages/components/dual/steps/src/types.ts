import type { NativeSchemaNodeBase } from '../../shared/native'

export type StepsConfig = NativeSchemaNodeBase<'steps'> & { items: readonly { label: string; description?: string; disabled?: boolean }[]; current?: number; action?: string; vertical?: boolean }
