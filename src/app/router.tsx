import { createBrowserRouter } from 'react-router-dom'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    lazy: async () => ({ Component: (await import('@/pages/kallebe-page')).KallebePage }),
  },
  {
    path: '*',
    lazy: async () => ({ Component: (await import('@/pages/kallebe-page')).KallebePage }),
  },
])
