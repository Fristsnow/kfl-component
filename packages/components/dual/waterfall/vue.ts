import type { VNodeChild } from 'vue'
import { component, vueView } from '../shared/vue'
import { createWaterfallView } from './index'
import type { WaterfallProps } from './index'

export const Waterfall = component<WaterfallProps<VNodeChild>>(
  'KflWaterfall', ['className', 'children', 'minColumnWidth', 'gap', 'pageSize', 'loadPage', 'renderItem', 'loadText', 'pendingText', 'endText', 'errorText'],
  (props, slots) => {
    const render = createWaterfallView(vueView)
    return () => render({ ...props, children: slots.default?.() ?? props.children, renderItem: props.renderItem ?? (slots.item && (item => slots.item?.({ item }))) })
  },
)
