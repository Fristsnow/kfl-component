export interface TransitionProps<N> {
  className?: string
  show: boolean
  effect?: 'fade' | 'slide' | 'collapse'
  duration?: number
  children?: N
}
