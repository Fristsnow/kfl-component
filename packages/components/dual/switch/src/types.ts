import type { NativeSchemaNodeBase } from '../../shared/native'

export type SwitchConfig = NativeSchemaNodeBase<'switch'> & { label: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; changeAction?: string }
