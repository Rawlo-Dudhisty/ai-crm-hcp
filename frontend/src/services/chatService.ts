import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function sendMessage(message: string) {
  try {
    const response = await api.post("/chat/", { message });
    return response.data;
  } catch (error: any) {
    console.error("Chat API error:", error.response?.data || error.message);
    throw new Error(`Chat request failed (${error.response?.status || "unknown"})`);
  }
}

export default api;
