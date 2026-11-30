import type { NativeSchemaNodeBase, TreeItem } from '../../shared/native'

export type TreeConfig = NativeSchemaNodeBase<'tree'> & { label: string; items: readonly TreeItem[]; selected?: string; defaultSelected?: string; defaultExpanded?: readonly string[]; changeAction?: string }
