import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createWaterfallView } from './index'
import type { WaterfallProps } from './index'

export function Waterfall<Item>(props: WaterfallProps<ReactNode, Item>) { return createWaterfallView<ReactNode, Item>(reactView)(props) }
