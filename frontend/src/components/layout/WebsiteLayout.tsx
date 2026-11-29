import type { FC } from 'react'
import { Outlet } from 'react-router'
import Footer from '../footer/Footer'
import Header from '../header/Header'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface WebsiteLayoutProps {}

const WebsiteLayout: FC<WebsiteLayoutProps> = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default WebsiteLayout
