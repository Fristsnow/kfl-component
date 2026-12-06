import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { ImageProps } from './types'

export function createImageView<N>({ state, el }: View<N>) {
  const [failedSrc, setFailedSrc] = state<string | undefined>(undefined)
  const [failedFallback, setFailedFallback] = state<string | undefined>(undefined)
  return ({ src, alt, fallbackSrc, width, height, className, fit = 'cover', loading = 'lazy' }: ImageProps) => {
    const failed = failedSrc() === src
    const usingFallback = failed && !!fallbackSrc && fallbackSrc !== src
    const fallbackKey = JSON.stringify([src, fallbackSrc])
    if (failed && (!usingFallback || failedFallback() === fallbackKey)) {
      return el('span', {
        'data-kfl-component': 'image', class: joinClassNames('kfl-dual-image kfl-dual-image-error', className), role: alt ? 'img' : undefined,
        'aria-label': alt || undefined, 'aria-hidden': alt ? undefined : 'true', style: { width: width === undefined ? undefined : width + 'px', height: height === undefined ? undefined : height + 'px' },
      }, alt)
    }
    const effectiveSrc = usingFallback ? fallbackSrc : src
    return el('img', {
      key: effectiveSrc, 'data-kfl-component': 'image', class: joinClassNames('kfl-dual-image', className), src: effectiveSrc, alt, width, height, loading, style: { objectFit: fit },
      onError: () => usingFallback ? setFailedFallback(fallbackKey) : setFailedSrc(src),
    })
  }
}
