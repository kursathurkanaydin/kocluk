import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import TaskService from '../../services/taskService';
import TodoListService from '../../services/todolistService';
import { Card, Input, Button, Loading, Alert, EmptyState, Badge } from '../../components/common';
import { TaskItem } from '../../components/student';
import { CheckSquare, Plus, ListTodo } from 'lucide-react';

const StudentTasks = () => {
  const { user } = useAuth();
  const [todoLists, setTodoLists] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [selectedTodoList, setSelectedTodoList] = useState(null);
  const [creating, setCreating] = useState(false);
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user?.email]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [todoListsRes, tasksRes] = await Promise.all([
        TodoListService.getAllTodoLists(user?.email),
        TaskService.getMyTasks(),
      ]);
      setTodoLists(todoListsRes || []);
      setTasks(tasksRes || []);
      if (todoListsRes?.length > 0 && !selectedTodoList) {
        setSelectedTodoList(todoListsRes[0].id);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodoList = async () => {
    try {
      setCreating(true);
      await TodoListService.createTodoList(user?.email);
      setSuccess('Todo list created!');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to create todo list');
    } finally {
      setCreating(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskDescription.trim() || !selectedTodoList) return;

    try {
      await TaskService.createTask(selectedTodoList, newTaskDescription.trim());
      setNewTaskDescription('');
      setSuccess('Task added!');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to add task');
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      await TaskService.toggleTaskStatus(taskId);
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to update task');
    }
  };

  const handleUpdateTask = async (taskId, description, status) => {
    try {
      await TaskService.updateTask(taskId, description, status);
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    // Note: There's no delete endpoint in the backend, we'll just mark as done
    try {
      const task = tasks.find((t) => t.id === taskId);
      if (task && task.status !== 'DONE') {
        await TaskService.toggleTaskStatus(taskId);
      }
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to delete task');
    }
  };

  const filteredTasks = showCompleted
    ? tasks
    : tasks.filter((t) => t.status !== 'DONE');

  const pendingCount = tasks.filter((t) => t.status === 'PENDING').length;
  const completedCount = tasks.filter((t) => t.status === 'DONE').length;

  if (loading) {
    return <Loading fullScreen text="Loading tasks..." />;
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-600">Track your daily goals and progress.</p>
        </div>
        {todoLists.length === 0 && (
          <Button
            variant="primary"
            onClick={handleCreateTodoList}
            loading={creating}
          >
            <Plus className="w-5 h-5 mr-2" />
            Create List
          </Button>
        )}
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="text-center">
          <p className="text-3xl font-bold text-primary-600">{pendingCount}</p>
          <p className="text-gray-600">Pending Tasks</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-green-600">{completedCount}</p>
          <p className="text-gray-600">Completed</p>
        </Card>
      </div>

      {todoLists.length > 0 ? (
        <>
          {/* Add Task Form */}
          <Card>
            <form onSubmit={handleAddTask} className="flex gap-3">
              <Input
                type="text"
                placeholder="Add a new task..."
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
                className="flex-1"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={!newTaskDescription.trim()}
              >
                <Plus className="w-5 h-5" />
              </Button>
            </form>
          </Card>

          {/* Filter */}
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCompleted(!showCompleted)}
            >
              {showCompleted ? 'Hide Completed' : 'Show Completed'}
            </Button>
          </div>

          {/* Task List */}
          {filteredTasks.length > 0 ? (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={CheckSquare}
              title="No tasks"
              description={
                showCompleted
                  ? 'Add your first task to get started!'
                  : 'All tasks are completed. Great job!'
              }
            />
          )}
        </>
      ) : (
        <Card className="text-center py-12">
          <ListTodo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Todo List Yet</h3>
          <p className="text-gray-500 mb-4">
            Create your first todo list to start tracking your tasks.
          </p>
          <Button
            variant="primary"
            onClick={handleCreateTodoList}
            loading={creating}
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Todo List
          </Button>
        </Card>
      )}
    </div>
  );
};

export default StudentTasks;
