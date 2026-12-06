import type { SchemaRenderContext } from '../../schema'
import type { AsyncButtonSchemaConfig } from './schema-types'

export function renderAsyncButtonSchema<N>(node: AsyncButtonSchemaConfig, { component, componentAttrs, renderText, hasAction, lookup, invoke }: SchemaRenderContext<N>): N {
  return component('AsyncButton', {
  ...componentAttrs, children: renderText(node.label), disabled: !hasAction(node.action) || Boolean(lookup(node.disabledFrom) ?? node.disabled),
  pendingText: node.pendingText, errorText: node.errorText,
  action: async () => invoke(node.action), onError: (value: unknown) => invoke(node.errorAction, { value }),
          })
}
