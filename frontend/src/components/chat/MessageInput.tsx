import type { FC, FormEvent } from "react";

interface MessageInputProps {
  // Hook your send logic in here. Default just stops the page reload.
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
}

const MessageInput: FC<MessageInputProps> = ({
  onSubmit = (e) => e.preventDefault(),
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="flex shrink-0 items-center gap-2 border-t border-gray-200 bg-white p-3"
    >
      <input
        type="text"
        name="message"
        autoComplete="off"
        placeholder="Type a message..."
        aria-label="Message"
        className="min-w-0 flex-1 rounded-full border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Send
      </button>
    </form>
  );
};

export default MessageInput;
