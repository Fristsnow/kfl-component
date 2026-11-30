import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type TabsSchemaConfig = SchemaNodeBase<'tabs'> & {
  items: readonly { id: string; label: string; disabled?: boolean; content?: SchemaContent }[]
  activeIdFrom?: string
  defaultActiveId?: string
  changeAction?: string
  panelSlot?: string
}
