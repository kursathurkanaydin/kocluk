import { useState, useEffect } from 'react';
import AdminService from '../../services/adminService';
import { Card, Loading, Alert, Avatar, Badge } from '../../components/common';
import { Users, GraduationCap, UserCheck, TrendingUp, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    userCount: 0,
    studentCount: 0,
    coachCount: 0,
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [userCount, studentCount, coachCount, lastUsers] = await Promise.all([
        AdminService.getUserCount(),
        AdminService.getStudentCount(),
        AdminService.getCoachCount(),
        AdminService.getLastRegisteredUsers(5),
      ]);

      setStats({
        userCount: userCount || 0,
        studentCount: studentCount || 0,
        coachCount: coachCount || 0,
      });
      setRecentUsers(lastUsers || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.userCount,
      icon: Users,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/50',
    },
    {
      title: 'Students',
      value: stats.studentCount,
      icon: GraduationCap,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/50',
    },
    {
      title: 'Coaches',
      value: stats.coachCount,
      icon: UserCheck,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/50',
    },
    {
      title: 'Active Rate',
      value: stats.userCount > 0 ? `${Math.round((stats.studentCount + stats.coachCount) / stats.userCount * 100)}%` : '0%',
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your platform statistics.</p>
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Users */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Registrations</h2>
          <Activity className="w-5 h-5 text-gray-400" />
        </div>

        {recentUsers.length > 0 ? (
          <div className="space-y-4">
            {recentUsers.map((user, index) => (
              <div
                key={user.id || index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    name={`${user.firstName || ''} ${user.lastName || ''}`}
                    size="md"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                </div>
                <Badge
                  variant={
                    user.role === 'ADMIN'
                      ? 'error'
                      : user.role === 'COACH'
                      ? 'primary'
                      : 'success'
                  }
                >
                  {user.role}
                </Badge>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">No recent registrations</p>
        )}
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">User Distribution</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-300">Students</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {stats.userCount > 0 ? Math.round((stats.studentCount / stats.userCount) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${stats.userCount > 0 ? (stats.studentCount / stats.userCount) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-300">Coaches</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {stats.userCount > 0 ? Math.round((stats.coachCount / stats.userCount) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${stats.userCount > 0 ? (stats.coachCount / stats.userCount) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Platform Health</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/50 rounded-lg">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">Active</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">System Status</p>
            </div>
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.userCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
