import type { SchemaRenderContext } from '../../schema'
import type { OverlaySchemaConfig } from './schema-types'

export function renderOverlaySchema<N>(node: OverlaySchemaConfig, { component, componentAttrs, describe, lookup, content, invoke }: SchemaRenderContext<N>): N {
  return component('Overlay', {
  ...componentAttrs, title: describe(lookup(node.titleFrom) ?? node.title), variant: node.variant, open: !!(lookup(node.openFrom) ?? node.open),
  closeOnBackdrop: node.closeOnBackdrop, children: content(node.children), footer: content(node.footer, 'footer'),
  onOpenChange: (value: boolean) => invoke(node.changeAction, { value }),
          })
}
