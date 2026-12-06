import type { NativeSchemaNodeBase } from '../../shared/native'

export type PaginationConfig = NativeSchemaNodeBase<'pagination'> & { total: number; pageSize?: number; defaultPage?: number; page?: number; changeAction?: string }
