export interface OverlayProps<N> {
  className?: string
  open: boolean
  title: string
  variant?: 'dialog' | 'drawer'
  onOpenChange: (open: boolean) => void
  closeOnBackdrop?: boolean
  children?: N
  footer?: N
}
