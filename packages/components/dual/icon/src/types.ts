import type { NativeSchemaNodeBase } from '../../shared/native'

export type IconConfig = NativeSchemaNodeBase<'icon'> & { name: 'check' | 'close' | 'info' | 'warning' | 'add' | 'remove' | 'left' | 'right' | 'up' | 'down' | 'more'; label?: string; size?: number }
