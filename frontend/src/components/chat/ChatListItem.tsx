import type { FC } from "react";
import Avatar from "./Avatar";

interface ChatListItemProps {
  fullName: string;
  lastMessage?: string;
  time?: string; // ISO date string
  isSelected: boolean;
  onClick: () => void;
}

const ChatListItem: FC<ChatListItemProps> = ({
  fullName,
  lastMessage,
  time,
  isSelected,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isSelected ? "true" : undefined}
      className={`flex w-full items-center gap-3 px-4 py-3 text-left ${
        isSelected ? "bg-blue-50" : "hover:bg-gray-50"
      }`}
    >
      <Avatar name={fullName} />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-sm font-semibold text-gray-900">
            {fullName}
          </p>
          {time && (
            <span className="shrink-0 text-xs text-gray-500">
              {new Date(time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>
        <p className="truncate text-sm text-gray-500">
          {lastMessage ?? "No messages yet"}
        </p>
      </div>
    </button>
  );
};

export default ChatListItem;
