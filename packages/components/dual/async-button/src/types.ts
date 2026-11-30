export interface AsyncButtonProps<N> {
  className?: string
  action: () => Promise<unknown>
  onError?: (error: unknown) => void
  disabled?: boolean
  pendingText?: string
  errorText?: string
  children?: N
}
