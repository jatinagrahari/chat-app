export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface RegisterPayload {
  userName: string;
  email: string;
  fullName: string;
  password: string;
}

export interface User {
  id: string;
  userName: string;
  email: string;
  fullName: string;
  avatar?: string | null;
}

export interface AuthContextType {
  user: User | null;
  login: (userdata: User) => void;
  logout: () => void;
  loading: boolean;
}
