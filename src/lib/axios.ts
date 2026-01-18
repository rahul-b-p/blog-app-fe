import { env } from "@/config/env";
import { useAlertStore } from "@/store/alert.store";
import axios from "axios";

const api = axios.create({
  baseURL: env.VITE_API_URL,
  withCredentials: true, // if using cookies
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Response interceptor
 */
api.interceptors.response.use(
  (response) => {
    if (response.config.method !== "get") {
      useAlertStore.getState().showAlert("success", "Operation successful");
    }
    return response;
  },
  (error) => {
    console.log(error.response.data.error);
    const message =
      error.response?.data?.error || error.message || "Something went wrong";

    useAlertStore.getState().showAlert("error", message);

    return Promise.reject(error);
  }
);

export default api;
