
import api from "./api";

const houseService = {
  getAll: async () => {
    const response = await api.get("/houses/");
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/houses/", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/houses/${id}`, data);
    return response.data;
  },

  updateFloor: async (id, floor) => {
    const response = await api.patch(`/houses/${id}/floor`, { floor });
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/houses/${id}`);
  },
};

export default houseService;
