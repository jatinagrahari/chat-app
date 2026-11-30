import type { FC } from "react";
import type { Message } from "../../types/chat.types";
import type { User } from "../../types/auth.types";
import Avatar from "./Avatar";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

interface ChatWindowProps {
  otherUser: User;
  messages: Message[];
  currentUserId: string;
  onBack: () => void;
  className?: string;
  onSendMessage: (content: string) => void;
}

const ChatWindow: FC<ChatWindowProps> = ({
  otherUser,
  messages,
  currentUserId,
  onBack,
  className = "",
  onSendMessage,
}) => {
  return (
    <section className={`flex min-h-0 flex-1 flex-col bg-gray-50 ${className}`}>
      {/* Conversation header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-3 sm:px-4">
        {/* Back button (mobile only) */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to chats"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 18l-6-6 6-6"
            />
          </svg>
        </button>

        <Avatar name={otherUser.fullName} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900">
            {otherUser.fullName}
          </p>
          <p className="truncate text-xs text-gray-500">
            @{otherUser.userName}
          </p>
        </div>
      </div>

      {/* Messages (only this area scrolls) */}
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-4 sm:px-6">
        {messages.length === 0 ? (
          <p className="pt-8 text-center text-sm text-gray-500">
            No messages yet. Say hi 👋
          </p>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              content={message.content}
              time={message.createdAt}
              isMine={message.senderId === currentUserId}
            />
          ))
        )}
      </div>

      <MessageInput onSend={onSendMessage} />
    </section>
  );
};

export default ChatWindow;
