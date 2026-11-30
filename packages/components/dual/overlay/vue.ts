import type { VNodeChild } from 'vue'
import { component, vueView } from '../shared/vue'
import { createOverlayView } from './index'
import type { OverlayProps } from './index'

export const Overlay = component<OverlayProps<VNodeChild>>(
  'KflOverlay', ['className', 'open', 'title', 'variant', 'onOpenChange', 'closeOnBackdrop', 'children', 'footer'],
  (props, slots) => {
    return createOverlayView(vueView, () => ({ ...props, children: slots.default?.() ?? props.children, footer: slots.footer?.() ?? props.footer }), () => props.open)
  }, ['open', 'closeOnBackdrop'],
)
