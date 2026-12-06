import type { NativeSchemaNodeBase, Option } from '../../shared/native'

export type SegmentedConfig = NativeSchemaNodeBase<'segmented'> & { label: string; options: readonly Option[]; defaultValue?: string; value?: string; changeAction?: string }
