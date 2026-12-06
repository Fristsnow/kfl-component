import { createVueRouter } from '@kfl-ui/utils/autoRouter'
import { createRouteMenu, resolveRoutes } from '@kfl-ui/utils/router'
import config from './routes.json'

const components = import.meta.glob('/src/views/**/*.vue')
const options = { config, components }

export const router = createVueRouter(options)
export const routeMenu = createRouteMenu(resolveRoutes('vue', options))
