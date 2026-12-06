import type { VNodeChild } from 'vue'
import { component, vueView } from '../shared/vue'
import { createTransitionView } from './index'
import type { TransitionProps } from './index'

export const Transition = component<TransitionProps<VNodeChild>>(
  'KflTransition', ['className', 'show', 'effect', 'duration', 'children'],
  (props, slots) => () => createTransitionView(vueView, { ...props, children: slots.default?.() ?? props.children }),
  ['show'],
)
