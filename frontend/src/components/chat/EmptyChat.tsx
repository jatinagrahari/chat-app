import type { FC } from "react";

interface EmptyChatProps {
  className?: string;
}

const EmptyChat: FC<EmptyChatProps> = ({ className = "" }) => {
  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center gap-3 bg-gray-50 p-6 text-center ${className}`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 10h8M8 14h5M21 12c0 4.4-4 8-9 8a9.9 9.9 0 01-4-.8L3 20l1.3-3.9A7.6 7.6 0 013 12c0-4.4 4-8 9-8s9 3.6 9 8z"
          />
        </svg>
      </div>
      <p className="text-base font-medium text-gray-700">
        Select a chat to start messaging
      </p>
      <p className="text-sm text-gray-500">
        Or search a user on the left to start a new chat.
      </p>
    </div>
  );
};

export default EmptyChat;
