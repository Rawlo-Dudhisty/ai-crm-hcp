import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ChatResponse {
  action: string;
  form?: Record<string, unknown>;
  field?: string;
  value?: string;
  result?: unknown;
  summary?: string;
  message?: string;
}

export const sendMessage = async (
  message: string
): Promise<ChatResponse> => {
  try {
    const response = await api.post("/chat/", {
      message,
    });

    return response.data;
  } catch (error) {
    console.error("Chat API Error:", error);

    throw error;
  }
};