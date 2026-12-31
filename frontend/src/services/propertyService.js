
import api from "./api";

const propertyService = {
  getAll: async () => {
    const response = await api.get("/properties/");
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/properties/", data);
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/properties/${id}`, data);
    return response.data;
  },
};

export default propertyService;
