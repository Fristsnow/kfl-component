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

export type FormValue = string | number | boolean
export type FormValues = Record<string, FormValue>
export interface FormField {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox'
  required?: boolean
  disabled?: boolean
  options?: readonly { label: string; value: string }[]
}
export interface FormProps {
  fields: readonly FormField[]
  values: FormValues
  onValuesChange: (values: FormValues) => void
  onSubmit: (values: FormValues) => void
  submitText?: string
}
export interface OverlayProps<N> {
  open: boolean
  title: string
  variant?: 'dialog' | 'drawer'
  onOpenChange: (open: boolean) => void
  closeOnBackdrop?: boolean
  children?: N
  footer?: N
}
export interface ImageProps {
  src: string
  alt: string
  fallbackSrc?: string
  width?: number
  height?: number
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  loading?: 'lazy' | 'eager'
}
export interface AsyncButtonProps<N> {
  action: () => Promise<unknown>
  onError?: (error: unknown) => void
  disabled?: boolean
  pendingText?: string
  errorText?: string
  children?: N
}
export interface WaterfallPage<Item> {
  items: readonly Item[]
  hasMore: boolean
}
export interface WaterfallRequest {
  page: number
  pageSize: number
  signal: AbortSignal
}
export interface WaterfallProps<N, Item = unknown> {
  pageSize?: number
  loadPage?: (request: WaterfallRequest) => Promise<WaterfallPage<Item>>
  renderItem?: (item: Item) => N
  loadText?: string
  pendingText?: string
  endText?: string
  errorText?: string
  children?: N
  minColumnWidth?: number
  gap?: number
}
export interface TabsProps<N> {
  items: readonly { id: string; label: string; disabled?: boolean }[]
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  renderPanel: (id: string) => N
}


export interface TableAction {
  id: string
  label: string
  variant?: 'default' | 'primary' | 'danger'
  disabled?: boolean
}



export interface TransitionProps<N> {
  show: boolean
  effect?: 'fade' | 'slide' | 'collapse'
  duration?: number
  children?: N
}
