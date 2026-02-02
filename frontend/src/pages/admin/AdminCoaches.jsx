import { useState, useEffect } from 'react';
import AdminService from '../../services/adminService';
import { Card, Button, Loading, Alert, Avatar, Badge, Input, EmptyState, StarRating } from '../../components/common';
import { Users, Search, Trash2, CheckCircle, XCircle } from 'lucide-react';

const AdminCoaches = () => {
  const [coaches, setCoaches] = useState([]);
  const [filteredCoaches, setFilteredCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, available, unavailable
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchCoaches();
  }, []);

  useEffect(() => {
    filterCoaches();
  }, [coaches, searchTerm, filter]);

  const fetchCoaches = async () => {
    try {
      setLoading(true);
      const response = await AdminService.getAllCoaches();
      setCoaches(response || []);
    } catch (err) {
      console.error(err);
      if (err.response?.status !== 204) {
        setError('Failed to load coaches');
      }
    } finally {
      setLoading(false);
    }
  };

  const filterCoaches = () => {
    let result = [...coaches];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (coach) =>
          coach.firstName?.toLowerCase().includes(term) ||
          coach.lastName?.toLowerCase().includes(term) ||
          coach.email?.toLowerCase().includes(term) ||
          coach.university?.toLowerCase().includes(term) ||
          coach.department?.toLowerCase().includes(term)
      );
    }

    // Availability filter
    if (filter === 'available') {
      result = result.filter((coach) => coach.isAvailable);
    } else if (filter === 'unavailable') {
      result = result.filter((coach) => !coach.isAvailable);
    }

    setFilteredCoaches(result);
  };

  const handleDelete = async (coachId) => {
    if (!window.confirm('Are you sure you want to delete this coach? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(coachId);
      await AdminService.deleteCoach(coachId);
      setSuccess('Coach deleted successfully');
      fetchCoaches();
    } catch (err) {
      console.error(err);
      setError('Failed to delete coach');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading coaches..." />;
  }

  const stats = {
    total: coaches.length,
    available: coaches.filter((c) => c.isAvailable).length,
    unavailable: coaches.filter((c) => !c.isAvailable).length,
    avgRating: coaches.length > 0
      ? (coaches.reduce((sum, c) => sum + (c.rate || 0), 0) / coaches.length).toFixed(1)
      : 0,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Coaches</h1>
        <p className="text-gray-600 dark:text-gray-400">View and manage all coaches on the platform.</p>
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
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Coaches</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.available}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Available</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-gray-400">{stats.unavailable}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Unavailable</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.avgRating}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Avg Rating</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name, email, university..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'available' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('available')}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Available
            </Button>
            <Button
              variant={filter === 'unavailable' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('unavailable')}
            >
              <XCircle className="w-4 h-4 mr-1" />
              Unavailable
            </Button>
          </div>
        </div>
      </Card>

      {/* Coaches List */}
      {filteredCoaches.length > 0 ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Coach</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">University</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Rating</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Students</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCoaches.map((coach) => (
                  <tr key={coach.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={`${coach.firstName || ''} ${coach.lastName || ''}`}
                          size="sm"
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {coach.firstName} {coach.lastName}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{coach.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-gray-900 dark:text-white">{coach.university || '-'}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{coach.department || '-'}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">
                      {coach.price?.toLocaleString() || 0} TL
                    </td>
                    <td className="py-3 px-4">
                      <StarRating rating={coach.rate || 0} size="sm" />
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={coach.isAvailable ? 'success' : 'secondary'}>
                        {coach.isAvailable ? 'Available' : 'Unavailable'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant="primary">{coach.students?.length || 0}</Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(coach.id)}
                        loading={deleting === coach.id}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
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
          title="No coaches found"
          description={searchTerm || filter !== 'all' ? 'Try adjusting your search or filters.' : 'No coaches have registered yet.'}
        />
      )}

      {/* Results count */}
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Showing {filteredCoaches.length} of {coaches.length} coaches
      </p>
    </div>
  );
};

export default AdminCoaches;
