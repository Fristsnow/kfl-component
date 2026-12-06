import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createTransitionView } from './index'
import type { TransitionProps } from './index'

export function Transition(props: TransitionProps<ReactNode>) { return createTransitionView(reactView, props) }
