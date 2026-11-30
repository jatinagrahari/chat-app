import type { User } from "./auth.types";

export interface Message {
  id: string;
  content: string;
  createdAt: string; // ISO date string
  updatedAt: string;
  chatId: string;
  senderId: string;
  sender?: Omit<User, "email">;
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
  createdAt: string;
  updatedAt: string; // ISO date string
}
