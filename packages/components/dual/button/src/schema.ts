import type { SchemaRenderContext } from '../../schema'
import type { ButtonSchemaConfig } from './schema-types'

export function renderButtonSchema<N>(node: ButtonSchemaConfig, { element, attrs, styled, hasAction, lookup, invoke }: SchemaRenderContext<N>): N {
  return element('button', { ...attrs, 'data-kfl-component': 'button', type: 'button', class: styled('kfl-dual-button kfl-dual-config-button'),
  disabled: !hasAction(node.action) || Boolean(lookup(node.disabledFrom) ?? node.disabled), onClick: () => invoke(node.action), children: node.label })
}
