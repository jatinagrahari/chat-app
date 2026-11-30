import api from "../lib/axios";

export const getSearchedUsers = async (query: string) => {
  const response = await api.get("/users", { params: { query } });
  return response.data;
};
