import type { NativeSchemaNodeBase, TreeItem } from '../../shared/native'

export type DropdownConfig = NativeSchemaNodeBase<'dropdown'> & { label: string; items: readonly Omit<TreeItem, 'children'>[]; action: string }
