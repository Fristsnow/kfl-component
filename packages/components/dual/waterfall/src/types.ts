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
  className?: string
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
