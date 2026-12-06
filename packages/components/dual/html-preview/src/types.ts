import type { NativeSchemaNodeBase } from '../../shared/native'

export type HtmlPreviewConfig = NativeSchemaNodeBase<'htmlPreview'> & { title: string; html: string; height?: number }
