import { useState, useEffect } from 'react';
import AdminService from '../../services/adminService';
import { Card, Button, Loading, Alert, Avatar, Badge, Input, EmptyState, Modal } from '../../components/common';
import { Users, Search, Trash2, UserPlus, Shield } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deleting, setDeleting] = useState(null);

  // Create admin modal
  const [showModal, setShowModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    phoneNumber: '',
    password: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await AdminService.getAllUsers();
      setUsers(response || []);
    } catch (err) {
      console.error(err);
      if (err.response?.status !== 204) {
        setError('Failed to load users');
      }
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let result = [...users];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (user) =>
          user.firstName?.toLowerCase().includes(term) ||
          user.lastName?.toLowerCase().includes(term) ||
          user.email?.toLowerCase().includes(term)
      );
    }

    // Role filter
    if (roleFilter !== 'all') {
      result = result.filter((user) => user.role === roleFilter);
    }

    setFilteredUsers(result);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(userId);
      await AdminService.deleteUser(userId);
      setSuccess('User deleted successfully');
      fetchUsers();
    } catch (err) {
      console.error(err);
      setError('Failed to delete user');
    } finally {
      setDeleting(null);
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);
      await AdminService.createAdmin(formData);
      setSuccess('Admin created successfully');
      setShowModal(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        username: '',
        phoneNumber: '',
        password: '',
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to create admin');
    } finally {
      setCreating(false);
    }
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case 'ADMIN':
        return 'error';
      case 'COACH':
        return 'primary';
      case 'STUDENT':
        return 'success';
      default:
        return 'secondary';
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading users..." />;
  }

  const stats = {
    total: users.length,
    admins: users.filter((u) => u.role === 'ADMIN').length,
    coaches: users.filter((u) => u.role === 'COACH').length,
    students: users.filter((u) => u.role === 'STUDENT').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Users</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage all users on the platform.</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <UserPlus className="w-5 h-5 mr-2" />
          Create Admin
        </Button>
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-red-600 dark:text-red-400">{stats.admins}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Admins</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.coaches}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Coaches</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.students}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Students</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={roleFilter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setRoleFilter('all')}
            >
              All
            </Button>
            <Button
              variant={roleFilter === 'ADMIN' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setRoleFilter('ADMIN')}
            >
              <Shield className="w-4 h-4 mr-1" />
              Admin
            </Button>
            <Button
              variant={roleFilter === 'COACH' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setRoleFilter('COACH')}
            >
              Coach
            </Button>
            <Button
              variant={roleFilter === 'STUDENT' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setRoleFilter('STUDENT')}
            >
              Student
            </Button>
          </div>
        </div>
      </Card>

      {/* Users List */}
      {filteredUsers.length > 0 ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">User</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Phone</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Role</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={`${user.firstName || ''} ${user.lastName || ''}`}
                          size="sm"
                        />
                        <span className="font-medium text-gray-900 dark:text-white">
                          {user.firstName} {user.lastName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{user.email}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{user.phoneNumber || '-'}</td>
                    <td className="py-3 px-4">
                      <Badge variant={getRoleBadgeVariant(user.role)}>
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(user.id)}
                        loading={deleting === user.id}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        disabled={user.role === 'ADMIN'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <EmptyState
          icon={Users}
          title="No users found"
          description={searchTerm || roleFilter !== 'all' ? 'Try adjusting your search or filters.' : 'No users have registered yet.'}
        />
      )}

      {/* Results count */}
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Showing {filteredUsers.length} of {users.length} users
      </p>

      {/* Create Admin Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create New Admin"
        size="md"
      >
        <form onSubmit={handleCreateAdmin} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
            />
          </div>

          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <Input
            label="Username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />

          <Input
            label="Phone Number"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="+905551234567"
            required
          />

          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setShowModal(false)} disabled={creating}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={creating}>
              Create Admin
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminUsers;
