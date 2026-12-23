import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export { fullTitle, notFound, pages } from './content/site'
export const render = (path: string) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)
