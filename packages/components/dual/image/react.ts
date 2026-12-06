import { reactView } from '../shared/react'
import { createImageView } from './index'
import type { ImageProps } from './index'

export function Image(props: ImageProps) { return createImageView(reactView)(props) }
