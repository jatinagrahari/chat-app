import api from "../lib/axios";
import type { ApiResponse } from "../types/api.types";
import type { Chat, Message } from "../types/chat.types";

export const getMyChats = async () => {
  const response = await api.get<ApiResponse<Chat[]>>("/chats/");
  return response.data;
};

export const getChatMessages = async (chatId: string) => {
  const response = await api.get<ApiResponse<Message[]>>(
    `/chats/${chatId}/messages`,
  );
  return response.data;
};

export const getOrCreateChat = async (receiverId: string) => {
  const response = await api.post<ApiResponse<Chat>>("/chats", { receiverId });
  return response.data;
};
