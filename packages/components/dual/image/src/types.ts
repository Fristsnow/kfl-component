export interface ImageProps {
  className?: string
  src: string
  alt: string
  fallbackSrc?: string
  width?: number
  height?: number
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  loading?: 'lazy' | 'eager'
}
