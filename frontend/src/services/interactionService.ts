import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface InteractionData {
  hcp_name: string;
  interaction_type: string;
  interaction_date: string;
  interaction_time: string;
  attendees: string;
  discussion: string;
  materials_shared: string;
  samples_distributed: string;
  sentiment: string;
  outcome: string;
  follow_up: string;
  summary?: string;
}

export async function saveInteraction(data: InteractionData) {
  const response = await api.post("/interactions/", data);
  return response.data;
}

export default api;