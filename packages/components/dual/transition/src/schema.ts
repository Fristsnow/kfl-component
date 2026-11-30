import type { SchemaRenderContext } from '../../schema'
import type { TransitionSchemaConfig } from './schema-types'

export function renderTransitionSchema<N>(node: TransitionSchemaConfig, { component, componentAttrs, lookup, content }: SchemaRenderContext<N>): N {
  return component('Transition', { ...componentAttrs, show: !!(lookup(node.showFrom) ?? node.show), effect: node.effect, duration: node.duration, children: content(node.children) })
}
