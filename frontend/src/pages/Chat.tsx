import { useEffect, useState, type FC } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatTopBar from "../components/chat/ChatTopBar";
import ChatWindow from "../components/chat/ChatWindow";
import EmptyChat from "../components/chat/EmptyChat";
import type { Chat, Message } from "../types/chat.types";
import { getChatMessages, getMyChats, getOrCreateChat } from "../api/chat.api";
import { useAuth } from "../context/AuthContext";
import { socket } from "../lib/socket";
import { getSearchedUsers } from "../api/user.api";
import type { SearchdUser } from "../types/api.types";
import { logoutUser } from "../api/auth.api";
import { useNavigate } from "react-router";

const ChatPage: FC = () => {
  const { user } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const selectedChat = chats.find((c) => c.id === selectedChatId);

  const otherUser = selectedChat?.participants.find((p) => {
    if (!user) return;
    return p.id !== user.id;
  });

  const handleSelectUser = async (selectedUser: SearchdUser) => {
    const existingChat = chats.find((chat) =>
      chat.participants.some((e) => e.id === selectedUser.id),
    );

    if (existingChat) setSelectedChatId(existingChat.id);
    setSearchQuery("");
    setSearchResults([]);

    try {
      const createdChat = await getOrCreateChat(selectedUser.id);
      setChats((prev) => [createdChat.data, ...prev]);
      setSelectedChatId(createdChat.data.id);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const getChats = async () => {
      try {
        const chatsResponse = await getMyChats();
        setChats(chatsResponse.data);
      } catch (error) {
        console.error(error);
      }
    };
    getChats();
  }, []);

  useEffect(() => {
    const fetchMessages = async (id: string) => {
      try {
        if (!id) return;
        const messagesResponse = await getChatMessages(id);
        setMessages(messagesResponse.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (!selectedChatId) return;

    fetchMessages(selectedChatId);
  }, [selectedChatId]);

  useEffect(() => {
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    socket.on("receive-message", (newMessage: Message) => {
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === newMessage.chatId
            ? {
                ...chat,
                messages: [newMessage],
                updatedAt: newMessage.createdAt,
              }
            : chat,
        ),
      );

      const chatExists = chats.some((chat) => chat.id === newMessage.chatId);

      if (!chatExists) {
        const fetchChats = async () => {
          const response = await getMyChats();
          setChats(response.data);
        };
        fetchChats();
      }

      if (newMessage.chatId !== selectedChatId) return;

      setMessages((prev) => [...prev, newMessage]);
    });

    return () => {
      socket.off("receive-message");
    };
  }, [selectedChatId, chats]);

  const handleSendMessage = (content: string) => {
    if (!selectedChatId) return;

    const selectedChat = chats.find((chat) => chat.id === selectedChatId);

    if (!selectedChat) return;

    if (!user) return;

    const receiver = selectedChat.participants.find((e) => e.id !== user.id);

    if (!receiver) return;

    socket.emit("send-message", { receiverId: receiver.id, content: content });
  };

  useEffect(() => {
    const searchUser = async () => {
      if (searchQuery.trim() === "") return setSearchResults([]);

      try {
        const fetchedUser = await getSearchedUsers(searchQuery.trim());
        setSearchResults(fetchedUser.data);
      } catch (error) {
        setSearchResults([]);
        console.error(error);
      }
    };
    const timeout = setTimeout(searchUser, 400);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/");
    logout();
  };

  if (!user) return null;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      <ChatTopBar userName={user.fullName} onLogout={handleLogout} />

      <div className="flex min-h-0 flex-1">
        {/* Mobile: show the list OR the conversation. Desktop: both. */}
        <ChatSidebar
          chats={chats}
          currentUserId={user.id}
          selectedChatId={selectedChatId}
          onSelectChat={setSelectedChatId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectUser={handleSelectUser}
          className={`w-full md:w-1/3 md:max-w-sm ${
            selectedChat ? "hidden md:flex" : "flex"
          }`}
        />

        {selectedChat && otherUser ? (
          <ChatWindow
            otherUser={otherUser}
            messages={messages}
            currentUserId={user.id}
            onBack={() => setSelectedChatId(null)}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <EmptyChat className="hidden md:flex" />
        )}
      </div>
    </div>
  );
};

export default ChatPage;
