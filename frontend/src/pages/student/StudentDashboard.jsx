import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StudentService from '../../services/studentService';
import GuidanceService from '../../services/guidanceService';
import { Card, Loading, Alert, Avatar, Badge, Button, EmptyState } from '../../components/common';
import { GuidanceCard } from '../../components/student';
import {
  User,
  Target,
  Calendar,
  CheckSquare,
  Users,
  ArrowRight,
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [guidances, setGuidances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, guidancesRes] = await Promise.all([
        StudentService.getProfile(),
        GuidanceService.getUserGuidances(),
      ]);
      setProfile(profileRes);
      // Ensure guidances is always an array
      setGuidances(Array.isArray(guidancesRes) ? guidancesRes : []);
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

  const activeGuidance = guidances.find((g) => g.status === 'ACCEPTED');
  const pendingGuidances = guidances.filter((g) => g.status === 'PENDING');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back!</h1>
          <p className="text-gray-600 dark:text-gray-400">Here's what's happening with your learning journey.</p>
        </div>
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
            <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">My Coach</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {profile?.studentCoachResponse?.fullName || profile?.studentCoachResponse?.email
                ? (profile.studentCoachResponse.fullName || profile.studentCoachResponse.email)
                : 'No coach yet'}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-secondary-100 dark:bg-secondary-900/50 rounded-lg">
            <Target className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">My Target</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {profile?.targetResponse?.university || 'Not set'}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-100 dark:bg-yellow-900/50 rounded-lg">
            <Calendar className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Active Guidances</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {guidances.filter((g) => g.status === 'ACCEPTED').length}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
            <CheckSquare className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Pending Requests</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {pendingGuidances.length}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <Card>
          <Card.Header>
            <Card.Title>My Profile</Card.Title>
          </Card.Header>
          <div className="flex items-center gap-4 mb-4">
            <Avatar
              name={`${profile?.firstName || ''} ${profile?.lastName || ''}`}
              size="xl"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {profile?.firstName} {profile?.lastName}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">{profile?.email}</p>
              <Badge variant="primary" className="mt-1">Student</Badge>
            </div>
          </div>
          {profile?.description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm">{profile.description}</p>
          )}
        </Card>

        {/* Target Card */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <Card.Title>My Target</Card.Title>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/student/target')}
              >
                Edit <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card.Header>
          {profile?.targetResponse ? (
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">University</p>
                <p className="font-medium text-gray-900 dark:text-white">{profile.targetResponse.university}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Department</p>
                <p className="font-medium text-gray-900 dark:text-white">{profile.targetResponse.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Target Rank</p>
                <p className="font-medium text-gray-900 dark:text-white">#{profile.targetResponse.rank}</p>
              </div>
            </div>
          ) : (
            <EmptyState
              icon={Target}
              title="No target set"
              description="Set your educational goals to track your progress."
              action={() => navigate('/student/target')}
              actionLabel="Set Target"
            />
          )}
        </Card>
      </div>

      {/* Pending Guidance Requests */}
      {pendingGuidances.length > 0 && (
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <Card.Title>Pending Guidance Requests</Card.Title>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/student/guidances')}
              >
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card.Header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingGuidances.slice(0, 2).map((guidance) => (
              <GuidanceCard
                key={guidance.id}
                guidance={guidance}
                isCoach={false}
              />
            ))}
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <Card.Header>
          <Card.Title>Quick Actions</Card.Title>
        </Card.Header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('/student/coaches')}
            className="justify-start"
          >
            <Users className="w-5 h-5 mr-2" />
            Find Coaches
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('/student/guidances')}
            className="justify-start"
          >
            <Calendar className="w-5 h-5 mr-2" />
            My Guidances
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('/student/tasks')}
            className="justify-start"
          >
            <CheckSquare className="w-5 h-5 mr-2" />
            My Tasks
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('/student/target')}
            className="justify-start"
          >
            <Target className="w-5 h-5 mr-2" />
            Set Target
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default StudentDashboard;
