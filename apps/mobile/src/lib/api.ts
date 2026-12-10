import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000/api",
  timeout: 12000,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("taskora.token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
