import type { FC } from "react";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../api/auth.api";
import { useNavigate } from "react-router";

const Header: FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
    logout();
  };

  return (
    <header className="relative w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: logo + app name */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            C
          </div>
          <span className="text-lg font-semibold text-gray-900">ChatApp</span>
        </a>

        {/* Center: nav links (desktop) */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Home
          </a>
          <a
            href="/about"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            About
          </a>
          <a
            href="/chat"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Messages
          </a>
        </nav>

        {/* Right: login + mobile menu icon */}
        <div className="flex items-center gap-2">
          {user ? (
            <button onClick={handleLogout}>
              <a
                href="/login"
                className="rounded-lg bg-red-600/80 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Logout
              </a>
            </button>
          ) : (
            <a
              href="/login"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Login
            </a>
          )}

          {/* Mobile menu: <details> opens/closes on click, no JS needed */}
          <details className="group md:hidden">
            <summary
              aria-label="Toggle menu"
              className="block cursor-pointer list-none rounded-lg p-2 text-gray-600 hover:bg-gray-100 [&::-webkit-details-marker]:hidden"
            >
              {/* Hamburger icon (shown when closed) */}
              <svg
                className="h-6 w-6 group-open:hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              {/* Close icon (shown when open) */}
              <svg
                className="hidden h-6 w-6 group-open:block"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>

            {/* Dropdown panel, full width below the header */}
            <nav className="absolute inset-x-0 top-full z-50 border-b border-gray-200 bg-white shadow-sm">
              <div className="flex flex-col px-4 py-2 sm:px-6">
                <a
                  href="/"
                  className="rounded-lg px-3 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  Home
                </a>
                <a
                  href="/about"
                  className="rounded-lg px-3 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  About
                </a>
                <a
                  href="/chat"
                  className="rounded-lg px-3 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  Messages
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
};

export default Header;
