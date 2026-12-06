import type { SchemaRenderContext } from '../schema'
import { renderGroupSchema } from '../group'
import type { GroupSchemaConfig } from '../group'
import { renderTextSchema } from '../text'
import type { TextSchemaConfig } from '../text'
import { renderSlotSchema } from '../slot'
import type { SlotSchemaConfig } from '../slot'
import { renderButtonSchema } from '../button'
import type { ButtonSchemaConfig } from '../button'
import { renderTableSchema } from '../table'
import type { TableSchemaConfig } from '../table'
import { renderFormSchema } from '../form'
import type { FormSchemaConfig } from '../form'
import { renderOverlaySchema } from '../overlay'
import type { OverlaySchemaConfig } from '../overlay'
import { renderImageSchema } from '../image'
import type { ImageSchemaConfig } from '../image'
import { renderAsyncButtonSchema } from '../async-button'
import type { AsyncButtonSchemaConfig } from '../async-button'
import { renderWaterfallSchema } from '../waterfall'
import type { WaterfallSchemaConfig } from '../waterfall'
import { renderTransitionSchema } from '../transition'
import type { TransitionSchemaConfig } from '../transition'
import { renderTabsSchema } from '../tabs'
import type { TabsSchemaConfig } from '../tabs'

export type CoreSchemaNode = GroupSchemaConfig
  | TextSchemaConfig
  | SlotSchemaConfig
  | ButtonSchemaConfig
  | TableSchemaConfig
  | FormSchemaConfig
  | OverlaySchemaConfig
  | ImageSchemaConfig
  | AsyncButtonSchemaConfig
  | WaterfallSchemaConfig
  | TransitionSchemaConfig
  | TabsSchemaConfig

const renderers = {
  group: renderGroupSchema,
  text: renderTextSchema,
  slot: renderSlotSchema,
  button: renderButtonSchema,
  table: renderTableSchema,
  form: renderFormSchema,
  overlay: renderOverlaySchema,
  image: renderImageSchema,
  asyncButton: renderAsyncButtonSchema,
  waterfall: renderWaterfallSchema,
  transition: renderTransitionSchema,
  tabs: renderTabsSchema,
}

export function isCoreSchemaNode(node: { type: string }): node is CoreSchemaNode {
  return Object.prototype.hasOwnProperty.call(renderers, node.type)
}

export function renderCoreSchema<N>(node: CoreSchemaNode, context: SchemaRenderContext<N>): N {
  const render = renderers[node.type] as (config: CoreSchemaNode, context: SchemaRenderContext<N>) => N
  return render(node, context)
}
