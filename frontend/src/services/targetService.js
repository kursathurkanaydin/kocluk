import api from '../api/axiosConfig';

const TargetService = {
  // Create a new target
  createTarget: async (university, department, rank) => {
    const response = await api.post('/targets/create', { university, department, rank });
    return response.data;
  },

  // Update a target
  updateTarget: async (id, university, department, rank) => {
    const response = await api.post('/targets/update', { id, university, department, rank });
    return response.data;
  },
};

export default TargetService;
