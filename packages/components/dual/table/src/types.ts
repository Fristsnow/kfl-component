export interface TableColumn<Row extends object> {
  key: Extract<keyof Row, string>
  title: string
  width?: string
  sortable?: boolean
  filters?: readonly { label: string; value: string }[]
  fixed?: 'left' | 'right'
  hidden?: boolean
}

export interface TableProps<N, Row extends object = Record<string, unknown>> {
  className?: string
  rows: readonly Row[]
  columns: readonly TableColumn<Row>[]
  rowKey: (row: Row) => string | number
  renderCell?: (row: Row, column: TableColumn<Row>) => N
  renderHeader?: (column: TableColumn<Row>) => N
  renderEmpty?: () => N
  renderFooter?: (rows: readonly Row[]) => N
  renderExpanded?: (row: Row) => N
  emptyText?: string
  caption?: string
  actions?: readonly TableAction[]
  actionsTitle?: string
  pageSize?: number
  height?: number
  scrollWidth?: number
  fixedHeader?: boolean
  virtual?: boolean | { rowHeight?: number; overscan?: number }
  onAction?: (action: string, row: Row) => void
  selectable?: boolean
  onSelectionChange?: (keys: readonly (string | number)[]) => void
}

export interface TableAction {
  id: string
  label: string
  variant?: 'default' | 'primary' | 'danger'
  disabled?: boolean
}
