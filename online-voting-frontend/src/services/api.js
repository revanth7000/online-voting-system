import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8081",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getApiMessage = (error) => {
  if (typeof error?.response?.data === "string") {
    return error.response.data;
  }

  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
};

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
};

export const candidateApi = {
  add: (payload) => api.post("/candidates/add", payload),
  list: () => api.get("/candidates"),
  vote: ({ userId, candidateId }) =>
    api.post("/candidates/vote", null, {
      params: { userId, candidateId },
    }),
  winner: () => api.get("/candidates/winner"),
};

export default api;
