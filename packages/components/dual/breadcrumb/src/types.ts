import type { NativeSchemaNodeBase } from '../../shared/native'

export type BreadcrumbConfig = NativeSchemaNodeBase<'breadcrumb'> & { items: readonly { label: string; href?: string }[]; separator?: string; label?: string }
