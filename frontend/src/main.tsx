import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import WebsiteLayout from './components/layout/WebsiteLayout.tsx'
import About from './pages/About.tsx'
import Chat from './pages/Chat.tsx'
import Home from './pages/Home.tsx'

const router = createBrowserRouter([
  {
    // Website pages: shared Header and Footer
    element: <WebsiteLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
    ],
  },
  // Full screen chat, no website Header/Footer
  { path: '/chat', element: <Chat /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
