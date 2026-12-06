import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createOverlayView } from './index'
import type { OverlayProps } from './index'

export function Overlay(props: OverlayProps<ReactNode>) { return createOverlayView(reactView, () => props)() }
