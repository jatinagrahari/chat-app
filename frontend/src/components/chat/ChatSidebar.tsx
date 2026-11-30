import type { FC } from "react";
import type { Chat } from "../../types/chat.types";
import type { User } from "../../types/auth.types";
import Avatar from "./Avatar";
import ChatListItem from "./ChatListItem";
import SearchBox from "./SearchBox";

interface ChatSidebarProps {
  chats: Chat[];
  currentUserId: string;
  selectedChatId: string | null;
  onSelectChat: (chatId: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchResults: User[];
  onSelectUser: (user: User) => void;
  className?: string;
}

const ChatSidebar: FC<ChatSidebarProps> = ({
  chats,
  currentUserId,
  selectedChatId,
  onSelectChat,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectUser,
  className = "",
}) => {
  const isSearching = searchQuery.trim() !== "";

  return (
    <aside
      className={`flex min-h-0 flex-col border-r border-gray-200 bg-white ${className}`}
    >
      {/* Search */}
      <div className="shrink-0 border-b border-gray-200 p-3">
        <SearchBox value={searchQuery} onChange={onSearchChange} />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {/* Search results (only while typing) */}
        {isSearching && (
          <section className="border-b border-gray-200">
            <h2 className="px-4 pt-3 pb-1 text-xs font-semibold tracking-wide text-gray-500 uppercase">
              Search results
            </h2>
            {searchResults.length === 0 ? (
              <p className="px-4 pb-3 text-sm text-gray-500">No users found.</p>
            ) : (
              <ul>
                {searchResults.map((user) => (
                  <li key={user.id}>
                    <button
                      type="button"
                      onClick={() => onSelectUser(user)}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50"
                    >
                      <Avatar name={user.fullName} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {user.fullName}
                        </p>
                        <p className="truncate text-xs text-gray-500">
                          @{user.userName}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Chat list */}
        <section>
          <h2 className="px-4 pt-3 pb-1 text-xs font-semibold tracking-wide text-gray-500 uppercase">
            Chats
          </h2>
          {chats.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">
              No chats yet. Search a user to start one.
            </p>
          ) : (
            <ul>
              {chats.map((chat) => {
                const otherUser = chat.participants.find(
                  (p) => p.id !== currentUserId,
                );
                const lastMessage = chat.messages[0];

                return (
                  <li key={chat.id}>
                    <ChatListItem
                      fullName={otherUser?.fullName ?? "Unknown user"}
                      lastMessage={lastMessage?.content}
                      time={lastMessage?.createdAt}
                      isSelected={chat.id === selectedChatId}
                      onClick={() => onSelectChat(chat.id)}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </aside>
  );
};

export default ChatSidebar;
