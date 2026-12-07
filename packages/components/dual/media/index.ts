import { safeHref } from '../shared/native'
import type { NativeRuntime, NativeSchemaNodeBase } from '../shared/native'

export type MediaConfig = NativeSchemaNodeBase<'media'> & {
  kind: 'audio' | 'video'
  src: string
  label: string
}

export function renderMedia<N>(config: MediaConfig, { element }: NativeRuntime<N>): N {
  const tag = config.kind === 'audio' ? 'audio' : 'video'
  return element(tag, {
    class: config.className,
    'aria-label': config.label,
    src: safeHref(config.src),
    controls: true,
    preload: 'metadata',
  })
}
