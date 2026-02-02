import api from '../api/axiosConfig';

const TodoListService = {
  // Create a new todo list
  createTodoList: async (studentEmail) => {
    const response = await api.post('/todolist', { studentEmail });
    return response.data;
  },

  // Get a todo list by ID
  getTodoList: async (id) => {
    const response = await api.get(`/todolist/${id}`);
    return response.data;
  },

  // Delete a todo list
  deleteTodoList: async (id) => {
    const response = await api.delete(`/todolist/${id}`);
    return response.data;
  },

  // Get all todo lists for a user
  getAllTodoLists: async (email) => {
    const response = await api.get(`/todolist/all/${email}`);
    return response.data;
  },
};

export default TodoListService;
