import api from '../api/axiosConfig';

const CommentService = {
  // Create a new comment/review
  createComment: async (content, rating, coachEmail) => {
    const response = await api.post('/comments', { content, rating, coachEmail });
    return response.data;
  },

  // Update a comment
  updateComment: async (commentId, content, rating) => {
    const response = await api.put(`/comments/${commentId}`, { content, rating });
    return response.data;
  },

  // Delete a comment
  deleteComment: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);
    return response.data;
  },

  // Get a single comment
  getComment: async (commentId) => {
    const response = await api.get(`/comments/${commentId}`);
    return response.data;
  },

  // Get all comments for a coach
  getCoachComments: async (coachEmail) => {
    const response = await api.get(`/comments/coachs/${coachEmail}`);
    return response.data;
  },
};

export default CommentService;
