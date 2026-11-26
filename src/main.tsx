import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Resume from './pages/Resume'
import CaseList from './pages/CaseList'
import CaseDetail from './pages/CaseDetail'
import Architecture from './pages/Architecture'
import NotFound from './pages/NotFound'
import './index.css'

// basename 跟随 Vite base（/portfolio/），本地与 GitHub Pages 行为一致。
const base = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: 'resume', element: <Resume /> },
        { path: 'cases', element: <CaseList /> },
        { path: 'cases/:slug', element: <CaseDetail /> },
        { path: 'architecture', element: <Architecture /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename: base },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
