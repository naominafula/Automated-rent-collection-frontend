
import api from "./api";

const invoiceService = {
  getAll: async () => {
    const response = await api.get("/invoices/");
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/invoices/", data);
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },
};

export default invoiceService;
