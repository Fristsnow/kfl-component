import type { VNodeChild } from 'vue'
import { component, vueView } from '../shared/vue'
import { createAsyncButtonView } from './index'
import type { AsyncButtonProps } from './index'

export const AsyncButton = component<AsyncButtonProps<VNodeChild>>(
  'KflAsyncButton', ['className', 'action', 'onError', 'disabled', 'pendingText', 'errorText', 'children'],
  (props, slots) => { const render = createAsyncButtonView(vueView); return () => render({ ...props, children: slots.default?.() ?? props.children }) },
  ['disabled'],
)
