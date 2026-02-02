import api from '../api/axiosConfig';

const CoachService = {
  // Get current coach's profile
  getProfile: async () => {
    const response = await api.get('/coach/me');
    return response.data;
  },

  // Update coach profile
  updateProfile: async (updateData) => {
    const response = await api.put('/coach/update', updateData);
    return response.data;
  },

  // Get all coaches (public)
  getAllCoaches: async () => {
    const response = await api.get('/coach');
    return response.data;
  },

  // Get coach by email
  getCoachByEmail: async (email) => {
    const response = await api.get(`/coach?email=${email}`);
    return response.data;
  },

  // Search coaches
  searchCoaches: async (filters) => {
    const params = new URLSearchParams();
    if (filters.department) params.append('department', filters.department);
    if (filters.university) params.append('university', filters.university);
    if (filters.firstName) params.append('firstName', filters.firstName);
    if (filters.lastName) params.append('lastName', filters.lastName);

    const response = await api.get(`/coach/search?${params.toString()}`);
    return response.data;
  },
};

export default CoachService;
