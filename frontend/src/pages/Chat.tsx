import { useEffect, useState, type FC } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatTopBar from "../components/chat/ChatTopBar";
import ChatWindow from "../components/chat/ChatWindow";
import EmptyChat from "../components/chat/EmptyChat";
import type { User } from "../types/chat.types";
import { getChatMessages, getMyChats } from "../api/chat.api";

const Chat: FC = () => {
  // UI state only
  // const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  // const [searchQuery, setSearchQuery] = useState("");

  // const selectedChat = DUMMY_CHATS.find((c) => c.id === selectedChatId);
  // const otherUser = selectedChat?.participants.find(
  //   (p) => p.id !== CURRENT_USER.id,
  // );

  // // Dummy data stand-ins: replace with API results later
  // const searchResults = DUMMY_USERS.filter(
  //   (u) =>
  //     u.fullName.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
  //     u.userName.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  // );
  // const messages = DUMMY_MESSAGES.filter((m) => m.chatId === selectedChatId);

  // const handleSelectUser = (user: User) => {
  //   const existingChat = DUMMY_CHATS.find((c) =>
  //     c.participants.some((p) => p.id === user.id),
  //   );
  //   if (existingChat) setSelectedChatId(existingChat.id);
  //   setSearchQuery("");
  // };

  useEffect(() => {
    const getChats = async () => {
      try {
        const chats = await getMyChats();
        const messages = await getChatMessages(
          "45b83b15-2d98-4219-9c1d-c733d0dbef07",
        );
        console.log(chats);
        console.log(messages.data);
      } catch (error) {
        console.error(error);
      }
    };
    getChats();
  }, []);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* <ChatTopBar userName={CURRENT_USER.fullName} /> */}

      <div className="flex min-h-0 flex-1">
        {/* Mobile: show the list OR the conversation. Desktop: both. */}
        {/* <ChatSidebar
          chats={DUMMY_CHATS}
          currentUserId={CURRENT_USER.id}
          selectedChatId={selectedChatId}
          onSelectChat={setSelectedChatId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectUser={handleSelectUser}
          className={`w-full md:w-1/3 md:max-w-sm ${
            selectedChat ? "hidden md:flex" : "flex"
          }`}
        /> */}

        {/* {selectedChat && otherUser ? (
          <ChatWindow
            otherUser={otherUser}
            messages={messages}
            currentUserId={CURRENT_USER.id}
            onBack={() => setSelectedChatId(null)}
          />
        ) : (
          <EmptyChat className="hidden md:flex" />
        )} */}
      </div>
    </div>
  );
};

export default Chat;
