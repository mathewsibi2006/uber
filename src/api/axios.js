import axios from "axios";
import BASE_URL from "../api";

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
});

export default api;