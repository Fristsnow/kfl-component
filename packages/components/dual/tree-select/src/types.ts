import type { NativeSchemaNodeBase, TreeItem } from '../../shared/native'

export type TreeSelectConfig = NativeSchemaNodeBase<'treeSelect'> & { label: string; items: readonly TreeItem[]; value?: string; defaultValue?: string; changeAction?: string }
