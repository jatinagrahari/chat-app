export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export interface SearchdUser {
  id: string;
  userName: string;
  fullName: string;
  avatar?: string | null;
}
