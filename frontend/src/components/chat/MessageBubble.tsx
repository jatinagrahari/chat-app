import type { FC } from "react";

interface MessageBubbleProps {
  content: string;
  time: string; // ISO date string
  isMine: boolean;
}

const MessageBubble: FC<MessageBubbleProps> = ({ content, time, isMine }) => {
  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3 py-2 sm:max-w-[65%] ${
          isMine
            ? "rounded-br-sm bg-blue-600 text-white"
            : "rounded-bl-sm bg-gray-100 text-gray-900"
        }`}
      >
        <p className="text-sm break-words whitespace-pre-wrap">{content}</p>
        <p
          className={`mt-1 text-right text-[11px] ${
            isMine ? "text-blue-100" : "text-gray-500"
          }`}
        >
          {new Date(time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
