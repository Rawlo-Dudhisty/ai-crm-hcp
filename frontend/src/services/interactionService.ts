import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export type InteractionData = Record<string, unknown>;

export const saveInteraction = async (data: InteractionData) => {
  const response = await api.post("/interactions/", data);
  return response.data;
};