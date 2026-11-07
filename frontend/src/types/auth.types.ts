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
