import { component, vueView } from '../shared/vue'
import { createImageView } from './index'
import type { ImageProps } from './index'

export const Image = component<ImageProps>(
  'KflImage', ['className', 'src', 'alt', 'fallbackSrc', 'width', 'height', 'fit', 'loading'],
  props => { const render = createImageView(vueView); return () => render(props) },
)
