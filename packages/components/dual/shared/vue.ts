import { defineComponent, h, onMounted, onUpdated, onBeforeUnmount, shallowRef, useId } from 'vue'
import type { Slots, VNodeChild } from 'vue'
import type { View } from './view'

export const vueView: View<VNodeChild> = {
  el(tag, props, ...children) {
    if (!props) return h(tag, children as VNodeChild[])
    const { onFieldChange, onKeyDown, ...attrs } = props
    if (onKeyDown) attrs.onKeydown = onKeyDown
    if (onFieldChange) {
      if (tag === 'select' || attrs.type === 'checkbox') attrs.onChange = onFieldChange
      else attrs.onInput = onFieldChange
    }
    return h(tag, attrs, children as VNodeChild[])
  },
  state<T>(initial: T) {
    const value = shallowRef<T>(initial)
    return [() => value.value, next => { value.value = next }]
  },
  ref: initial => ({ current: initial }),
  id: useId,
  onDispose: onBeforeUnmount,
  afterRender(callback) {
    onMounted(callback)
    onUpdated(callback)
  },
}

export function component<P extends object>(
  name: string,
  keys: (keyof P & string)[],
  setup: (props: P, slots: Slots) => () => VNodeChild,
  booleanKeys: (keyof P & string)[] = [],
) {
  const props = Object.fromEntries(keys.map(key => [key, booleanKeys.includes(key) ? Boolean : null]))
  return defineComponent({
    name,
    props,
    setup: (values, { slots }) => setup(values as P, slots),
  }) as unknown as new () => { $props: P; $slots: Slots; $el: HTMLElement }
}
