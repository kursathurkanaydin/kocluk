import api from '../api/axiosConfig';

const StudentService = {
  // Get current student's profile
  getProfile: async () => {
    const response = await api.get('/students/me');
    return response.data;
  },

  // Cancel coach relationship
  cancelCoach: async () => {
    const response = await api.get('/students/cancel-coach');
    return response.data;
  },

  // Update student profile
  updateProfile: async (email, updateData) => {
    const response = await api.post(`/students/update/${email}`, updateData);
    return response.data;
  },
};

export default StudentService;
