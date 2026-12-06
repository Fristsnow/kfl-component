import type { SchemaNode } from '@kfl-ui/components/dual/vue'

import workbench from './tasks/workbench.json'
import taskEditor from './tasks/task-editor.json'
import bulkComplete from './tasks/bulk-complete.json'
import waterfall from './waterfall.json'
import catalogMeta from './components/catalog.json'
import display from './components/display.json'
import navigation from './components/navigation.json'
import fields from './components/fields.json'
import data from './components/data.json'
import utilities from './components/utilities.json'

type TabsConfig = Extract<SchemaNode, { type: 'tabs' }>
type Tab = TabsConfig['items'][number]

const catalog: Tab = {
  id: catalogMeta.id,
  label: catalogMeta.label,
  content: {
    type: 'group',
    children: [
      catalogMeta.intro as SchemaNode,
      catalogMeta.status as SchemaNode,
      { type: 'tabs', key: 'categories', items: [display, navigation, fields, data, utilities] as readonly Tab[] },
    ],
  },
}

export const componentConfig: SchemaNode = {
  type: 'group',
  children: [
    { type: 'tabs', items: [workbench as Tab, waterfall as Tab, catalog] },
    taskEditor as SchemaNode,
    bulkComplete as SchemaNode,
  ],
}
