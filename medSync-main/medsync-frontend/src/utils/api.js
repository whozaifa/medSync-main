import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL, // Read from .env
  withCredentials: true, // Send cookies with requests
});

export default api;