import type { RouteObject } from 'react-router'
import { AppLayout } from './layout/AppLayout'
import { HomeRoute } from './routes/HomeRoute'

// The route table sits above layout → routes → ui → calc: it wires the layout to the route components.
// Each calculator gets its own route here as its use case is implemented.
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [{ index: true, element: <HomeRoute /> }],
  },
]
