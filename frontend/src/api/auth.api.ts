import api from "../lib/axios";
import type { LoginPayload, RegisterPayload } from "../types/auth.types";

export const logInUser = async (data: LoginPayload) => {
  const response = await api.post(`/auth/login-user`, data);

  return response.data;
};

export const registerUser = async (data: RegisterPayload) => {
  const response = await api.post(`/auth/register-user`, data);

  return response.data;
};

export const logoutUser = async () => {
  await api.post(`/auth/logout`);
};

export const getCurrentUser = async () => {
  const response = await api.get(`/auth/me`);

  return response.data;
};
