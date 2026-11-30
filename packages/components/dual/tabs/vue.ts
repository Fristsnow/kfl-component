import type { VNodeChild } from 'vue'
import { component, vueView } from '../shared/vue'
import { createTabsView } from './index'
import type { TabsProps } from './index'

type VueTabsProps = Omit<TabsProps<VNodeChild>, 'renderPanel'> & Partial<Pick<TabsProps<VNodeChild>, 'renderPanel'>>

export const Tabs = component<VueTabsProps>(
  'KflTabs', ['className', 'items', 'activeId', 'defaultActiveId', 'onActiveChange', 'renderPanel'],
  (props, slots) => {
    const render = createTabsView(vueView, props.defaultActiveId)
    return () => render({ ...props, renderPanel: props.renderPanel ?? (id => slots.panel?.({ id })) })
  },
)
