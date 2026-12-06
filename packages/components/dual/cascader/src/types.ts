import type { NativeSchemaNodeBase, TreeItem } from '../../shared/native'

export type CascaderConfig = NativeSchemaNodeBase<'cascader'> & { label: string; items: readonly TreeItem[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string }
