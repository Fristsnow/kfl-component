import type { ReactNode } from 'react'
import { reactView } from '../shared/react'
import { createTabsView } from './index'
import type { TabsProps } from './index'

export function Tabs(props: TabsProps<ReactNode>) { return createTabsView(reactView, props.defaultActiveId)(props) }
