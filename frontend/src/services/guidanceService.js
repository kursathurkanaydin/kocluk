import api from '../api/axiosConfig';

const GuidanceService = {
  // Create a new guidance request
  createGuidance: async (coachEmail, price) => {
    const response = await api.post('/guidances', { coachEmail, price });
    return response.data;
  },

  // Get user's guidances
  getUserGuidances: async () => {
    const response = await api.get('/guidances/user');
    // Backend returns { userEmail, guidances: [...] }
    return response.data?.guidances || [];
  },

  // Accept guidance request (for coaches)
  acceptGuidance: async (coachEmail, guidanceId) => {
    const response = await api.get(`/guidances/accept/${coachEmail}/${guidanceId}`);
    return response.data;
  },

  // Cancel guidance request
  cancelGuidance: async (studentEmail, guidanceId) => {
    const response = await api.get(`/guidances/cancel/${studentEmail}/${guidanceId}`);
    return response.data;
  },

  // Reject guidance request (for coaches)
  rejectGuidance: async (coachEmail, guidanceId) => {
    const response = await api.get(`/guidances/reject/${coachEmail}/${guidanceId}`);
    return response.data;
  },
};

export default GuidanceService;
