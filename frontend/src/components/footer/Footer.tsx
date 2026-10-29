import type { FC } from 'react'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-start md:justify-between">
        {/* App name + tagline */}
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
              C
            </div>
            <span className="text-base font-semibold text-gray-900">ChatApp</span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Simple, fast and private messaging with your friends.
          </p>
        </div>

        {/* Links */}
        <nav className="flex gap-6">
          <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
            Home
          </a>
          <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
            About
          </a>
          <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
            Messages
          </a>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-gray-500 sm:px-6 md:text-left">
          © 2026 ChatApp. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
