import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { OverlayProps } from './types'

export function createOverlayView<N>({ id, ref, afterRender, el }: View<N>, props: () => OverlayProps<N>, isOpen = () => props().open) {
  const heading = id()
  const dialog = ref<HTMLDialogElement | null>(null)
  afterRender(() => {
    const element = dialog.current
    if (element && isOpen() !== element.open) {
      if (isOpen()) element.showModal()
      else element.close()
    }
  })
  return () => {
    const { title, variant = 'dialog', children, footer, onOpenChange, closeOnBackdrop, className } = props()
    return el('dialog', {
      ref: (element: HTMLDialogElement | null) => { dialog.current = element },
      'data-kfl-component': 'overlay', class: joinClassNames('kfl-dual-overlay kfl-dual-' + variant, className), 'data-kfl-part': 'overlay',
      'aria-labelledby': heading,
      onCancel: (event: Event) => { event.preventDefault(); onOpenChange(false) },
      onClick: (event: MouseEvent) => {
        if (!closeOnBackdrop || event.target !== event.currentTarget) return
        const rect = (event.currentTarget as HTMLDialogElement).getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) onOpenChange(false)
      },
    }, el('header', { 'data-kfl-part': 'overlay-header' }, el('h2', { id: heading }, title),
      el('button', { type: 'button', class: 'kfl-dual-close', 'aria-label': '关闭', onClick: () => onOpenChange(false) }, '×')),
    el('div', { class: 'kfl-dual-overlay-content', 'data-kfl-part': 'overlay-content' }, children),
    footer != null && el('footer', { 'data-kfl-part': 'overlay-footer' }, footer))
  }
}
