
import api from "./api";

const authService = {
  login: async (credentials) => {
    const formData = new URLSearchParams();
    formData.set("username", credentials.username);
    formData.set("password", credentials.password);

    const response = await api.post("/auth/login", formData, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};

export default authService;
