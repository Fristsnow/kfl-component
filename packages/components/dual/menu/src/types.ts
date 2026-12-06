import type { NativeSchemaNodeBase, TreeItem } from '../../shared/native'

export type MenuConfig = NativeSchemaNodeBase<'menu'> & { label: string; items: readonly TreeItem[]; selected?: string; defaultSelected?: string; layout?: 'horizontal' | 'vertical'; horizontal?: boolean; changeAction?: string }
