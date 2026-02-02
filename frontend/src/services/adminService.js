import api from '../api/axiosConfig';

const AdminService = {
  // ========== USER ENDPOINTS ==========
  // Get all users
  getAllUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  // Get user count
  getUserCount: async () => {
    const response = await api.get('/admin/users/count');
    return response.data;
  },

  // Get last registered users
  getLastRegisteredUsers: async (limit = 10) => {
    const response = await api.get(`/admin/users/last-registered-users?limit=${limit}`);
    return response.data;
  },

  // Get user by email
  getUserByEmail: async (email) => {
    const response = await api.get(`/admin/users/by-email?email=${email}`);
    return response.data;
  },

  // Delete user
  deleteUser: async (userId) => {
    const response = await api.delete(`/admin/users/delete?userId=${userId}`);
    return response.data;
  },

  // Create admin user
  createAdmin: async (userData) => {
    const response = await api.post('/admin/users/create-admin', userData);
    return response.data;
  },

  // ========== STUDENT ENDPOINTS ==========
  // Get all students
  getAllStudents: async () => {
    const response = await api.get('/admin/students');
    return response.data;
  },

  // Get student count
  getStudentCount: async () => {
    const response = await api.get('/admin/students/count');
    return response.data;
  },

  // Get students without coach
  getStudentsWithoutCoach: async () => {
    const response = await api.get('/admin/students/without-coach');
    return response.data;
  },

  // Get students with coach
  getStudentsWithCoach: async () => {
    const response = await api.get('/admin/students/with-coach');
    return response.data;
  },

  // Get recently registered students
  getRecentlyRegisteredStudents: async (limit = 10) => {
    const response = await api.get(`/admin/students/recently-registered?limit=${limit}`);
    return response.data;
  },

  // Delete student
  deleteStudent: async (studentId) => {
    const response = await api.delete(`/admin/students/delete?studentId=${studentId}`);
    return response.data;
  },

  // ========== COACH ENDPOINTS ==========
  // Get all coaches
  getAllCoaches: async () => {
    const response = await api.get('/admin/coaches');
    return response.data;
  },

  // Get coach count
  getCoachCount: async () => {
    const response = await api.get('/admin/coaches/count');
    return response.data;
  },

  // Get recently registered coaches
  getRecentlyRegisteredCoaches: async (limit = 10) => {
    const response = await api.get(`/admin/coaches/recently-registered?limit=${limit}`);
    return response.data;
  },

  // Delete coach
  deleteCoach: async (coachId) => {
    const response = await api.delete(`/admin/coaches/delete?coachId=${coachId}`);
    return response.data;
  },

  // ========== COMMENT ENDPOINTS ==========
  // Delete comment
  deleteComment: async (commentId) => {
    const response = await api.delete(`/admin/comments/${commentId}`);
    return response.data;
  },
};

export default AdminService;
