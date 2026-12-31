
import api from "./api";

const tenantService = {
  getAll: async () => {
    const response = await api.get("/tenants/");
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/tenants/", data);
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/tenants/${id}`);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/tenants/${id}`, data);
    return response.data;
  },

  deactivate: async (id) => {
    const response = await api.patch(`/tenants/${id}/deactivate`);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/tenants/${id}`);
  },
};

export default tenantService;
