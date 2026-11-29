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
  userName: string;
  email: string;
  fullName: string;
}

export interface AuthContext {
  user: User | null;
  login: (userdata: User) => void;
  logout: () => void;
}
