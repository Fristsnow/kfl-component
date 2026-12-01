import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { TransitionProps } from './types'

export function createTransitionView<N>({ el }: View<N>, { show, effect = 'fade', duration = 180, children, className }: TransitionProps<N>) {
  const milliseconds = Number.isFinite(duration) ? Math.max(0, duration) : 180
  return el('div', {
    'data-kfl-component': 'transition', class: joinClassNames('kfl-dual-transition kfl-dual-transition-' + effect, className),
    'data-show': show ? 'true' : 'false',
    'aria-hidden': show ? undefined : 'true',
    style: { '--kfl-transition-duration': milliseconds + 'ms' },
    ref: (element: HTMLDivElement | null) => { if (element) element.inert = !show },
  }, el('div', { class: 'kfl-dual-transition-content' }, children))
}
