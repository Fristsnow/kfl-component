export interface TabsProps<N> {
  className?: string
  items: readonly { id: string; label: string; disabled?: boolean }[]
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  renderPanel: (id: string) => N
}
