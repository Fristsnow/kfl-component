import { createElement, useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { View } from './view'

export const reactView: View<ReactNode> = {
  el(tag, props, ...children) {
    if (!props) return createElement(tag, null, ...children as ReactNode[])
    const { class: className, for: htmlFor, colspan: colSpan, tabindex: tabIndex, onFieldChange: onChange, ...attrs } = props
    return createElement(tag, { ...attrs, className, htmlFor, colSpan, tabIndex, onChange }, ...children as ReactNode[])
  },
  state<T>(initial: T): [() => T, (value: T) => void] {
    const [value, setValue] = useState<T>(() => initial)
    return [() => value, (next: T) => setValue(() => next)]
  },
  ref: useRef,
  id: useId,
  afterRender: useEffect,
  onDispose: callback => useEffect(() => callback, []),
}
