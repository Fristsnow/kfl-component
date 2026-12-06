import type { SchemaNodeBase } from '../../shared/native'
import type { TableColumn, TableAction } from './types'

export type TableSchemaConfig = SchemaNodeBase<'table'> & {
  rows?: readonly Record<string, unknown>[]
  rowsFrom?: string
  columns: readonly TableColumn<Record<string, unknown>>[]
  rowKey: string
  caption?: string
  emptyText?: string
  cellSlot?: string
  headerSlot?: string
  emptySlot?: string
  footerSlot?: string
  expandedSlot?: string
  actionsTitle?: string
  selectable?: boolean
  selectionAction?: string
  pageSize?: number
  height?: number
  scrollWidth?: number
  fixedHeader?: boolean
  virtual?: boolean | { rowHeight?: number; overscan?: number }
  actions?: readonly (TableAction & { action?: string })[]
}
