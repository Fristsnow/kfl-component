import type { NativeSchemaNodeBase } from '../../shared/native'

export type CheckboxConfig = NativeSchemaNodeBase<'checkbox'> & { label: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; indeterminate?: boolean; changeAction?: string }
