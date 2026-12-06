import { nativeHelpers, safeHref } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { LinkConfig } from './types'

export function renderLink<N>(node: LinkConfig, runtime: NativeRuntime<N>): N {
  const { text } = nativeHelpers(runtime)
  return text('a', node.label, {
          class: 'kfl-ui-link' + (node.underline === false ? ' kfl-ui-link-plain' : ''), href: safeHref(node.href),
          target: node.newTab ? '_blank' : undefined, rel: node.newTab ? 'noopener noreferrer' : undefined,
        })
}
