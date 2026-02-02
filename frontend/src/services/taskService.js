import api from '../api/axiosConfig';

const TaskService = {
  // Create a new task
  createTask: async (toDoListId, description) => {
    const response = await api.post('/tasks', { toDoListId, description });
    return response.data;
  },

  // Update a task
  updateTask: async (id, description, status) => {
    const response = await api.post('/tasks/update', { id, description, status });
    return response.data;
  },

  // Get a single task
  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  // Get all tasks for current student
  getMyTasks: async () => {
    const response = await api.get('/tasks/tasks');
    return response.data;
  },

  // Get all tasks for a user (admin only)
  getAllTasksByEmail: async (email) => {
    const response = await api.get(`/tasks/all/${email}`);
    return response.data;
  },

  // Toggle task status
  toggleTaskStatus: async (id) => {
    const response = await api.put(`/tasks/status/${id}`);
    return response.data;
  },
};

export default TaskService;
