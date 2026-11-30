import type { Chat, Message, User } from "../types/chat.types";

// Dummy data for building the chat UI. Replace with API data later.

export const CURRENT_USER: User = {
  id: "u-me",
  userName: "jatin",
  fullName: "Jatin Agrahari",
};

export const DUMMY_USERS: User[] = [
  { id: "u-1", userName: "alex_k", fullName: "Alex Kumar" },
  { id: "u-2", userName: "priya", fullName: "Priya Sharma" },
  { id: "u-3", userName: "rahul_dev", fullName: "Rahul Verma" },
  { id: "u-4", userName: "sneha", fullName: "Sneha Patel" },
  { id: "u-5", userName: "arjun99", fullName: "Arjun Mehta" },
];

export const DUMMY_MESSAGES: Message[] = [
  // Chat with Alex
  { id: "m-1", chatId: "c-1", senderId: "u-1", content: "Hey Jatin! How is the chat app going?", createdAt: "2026-11-30T09:12:00.000Z" },
  { id: "m-2", chatId: "c-1", senderId: "u-me", content: "Going well. Just finished the login and register pages.", createdAt: "2026-11-30T09:14:00.000Z" },
  { id: "m-3", chatId: "c-1", senderId: "u-1", content: "Nice. Are you using Socket.IO for the messages?", createdAt: "2026-11-30T09:15:00.000Z" },
  { id: "m-4", chatId: "c-1", senderId: "u-me", content: "Yes. The server upgrades the HTTP connection to a WebSocket, then both sides can send messages any time.", createdAt: "2026-11-30T09:17:00.000Z" },
  { id: "m-5", chatId: "c-1", senderId: "u-1", content: "That is cool. Send me the link when it is live!", createdAt: "2026-11-30T09:18:00.000Z" },
  { id: "m-6", chatId: "c-1", senderId: "u-me", content: "Sure 👍", createdAt: "2026-11-30T09:19:00.000Z" },

  // Chat with Priya
  { id: "m-7", chatId: "c-2", senderId: "u-me", content: "Did you push the backend changes?", createdAt: "2026-11-29T18:40:00.000Z" },
  { id: "m-8", chatId: "c-2", senderId: "u-2", content: "Yes, pushed them an hour ago. Check the chats API.", createdAt: "2026-11-29T18:45:00.000Z" },

  // Chat with Rahul
  { id: "m-9", chatId: "c-3", senderId: "u-3", content: "Can we meet tomorrow to talk about the database schema and the message model?", createdAt: "2026-11-28T12:05:00.000Z" },
];

const lastMessage = (chatId: string): Message[] => {
  const messages = DUMMY_MESSAGES.filter((m) => m.chatId === chatId);
  return messages.slice(-1);
};

export const DUMMY_CHATS: Chat[] = [
  {
    id: "c-1",
    participants: [CURRENT_USER, DUMMY_USERS[0]],
    messages: lastMessage("c-1"),
    updatedAt: "2026-11-30T09:19:00.000Z",
  },
  {
    id: "c-2",
    participants: [CURRENT_USER, DUMMY_USERS[1]],
    messages: lastMessage("c-2"),
    updatedAt: "2026-11-29T18:45:00.000Z",
  },
  {
    id: "c-3",
    participants: [CURRENT_USER, DUMMY_USERS[2]],
    messages: lastMessage("c-3"),
    updatedAt: "2026-11-28T12:05:00.000Z",
  },
];
