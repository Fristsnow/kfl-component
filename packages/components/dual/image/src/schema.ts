import type { SchemaRenderContext } from '../../schema'
import type { ImageSchemaConfig } from './schema-types'

export function renderImageSchema<N>(node: ImageSchemaConfig, { component, attrs }: SchemaRenderContext<N>): N {
  const { type: _type, key: _key, ...image } = node
  return component('Image', { ...attrs, ...image })
}
