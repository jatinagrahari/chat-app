import type { FC } from "react";
import { Link } from "react-router";

interface ChatTopBarProps {
  userName: string;
  onLogout?: () => void;
}

const ChatTopBar: FC<ChatTopBarProps> = ({ userName, onLogout }) => {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4">
      {/* Logo + app name */}
      <Link to="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
          C
        </div>
        <span className="text-lg font-semibold text-gray-900">ChatApp</span>
      </Link>

      {/* Logged-in user + logout */}
      <div className="flex min-w-0 items-center gap-3">
        <span className="hidden truncate text-sm font-medium text-gray-700 sm:block">
          {userName}
        </span>
        <button
          type="button"
          onClick={onLogout}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default ChatTopBar;
