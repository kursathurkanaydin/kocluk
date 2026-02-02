import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CoachService from '../../services/coachService';
import GuidanceService from '../../services/guidanceService';
import { Card, Loading, Alert, Avatar, Badge, Button, StarRating, EmptyState } from '../../components/common';
import { GuidanceCard } from '../../components/student';
import {
  Users,
  Calendar,
  Star,
  DollarSign,
  ArrowRight,
  Clock,
} from 'lucide-react';

const CoachDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [guidances, setGuidances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, guidancesRes] = await Promise.all([
        CoachService.getProfile(),
        GuidanceService.getUserGuidances(),
      ]);
      setProfile(profileRes);
      setGuidances(Array.isArray(guidancesRes) ? guidancesRes : []);
    } catch (err) {
      console.error(err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (guidanceId) => {
    try {
      setActionLoading(true);
      await GuidanceService.acceptGuidance(user.email, guidanceId);
      setSuccess('Guidance accepted successfully!');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to accept guidance');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (guidanceId) => {
    try {
      setActionLoading(true);
      await GuidanceService.rejectGuidance(user.email, guidanceId);
      setSuccess('Guidance rejected');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to reject guidance');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  const pendingGuidances = guidances.filter((g) => g.status === 'PENDING');
  const activeGuidances = guidances.filter((g) => g.status === 'ACCEPTED');
  const totalStudents = profile?.students?.length || activeGuidances.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Coach Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your students and guidance requests.</p>
        </div>
        <Badge variant={profile?.isAvailable ? 'success' : 'secondary'}>
          {profile?.isAvailable ? 'Available' : 'Not Available'}
        </Badge>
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-lg">
            <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Students</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStudents}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-100 dark:bg-yellow-900/50 rounded-lg">
            <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Pending Requests</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingGuidances.length}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-secondary-100 dark:bg-secondary-900/50 rounded-lg">
            <Star className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Rating</p>
            <div className="flex items-center gap-1">
              <StarRating rating={profile?.rate || 0} size="sm" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {(profile?.rate || 0).toFixed(1)}
              </span>
            </div>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Price/Month</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {profile?.price?.toLocaleString() || 0} TL
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <Card.Title>My Profile</Card.Title>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/coach/profile')}
              >
                Edit <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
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
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="primary">Coach</Badge>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            {profile?.university && (
              <p className="text-gray-600 dark:text-gray-300">
                <span className="font-medium">University:</span> {profile.university}
              </p>
            )}
            {profile?.department && (
              <p className="text-gray-600 dark:text-gray-300">
                <span className="font-medium">Department:</span> {profile.department}
              </p>
            )}
            {profile?.biography && (
              <p className="text-gray-600 dark:text-gray-300 line-clamp-2">{profile.biography}</p>
            )}
          </div>
        </Card>

        {/* Active Students */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <Card.Title>Active Students</Card.Title>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/coach/students')}
              >
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card.Header>
          {profile?.students?.length > 0 ? (
            <div className="space-y-3">
              {profile.students.slice(0, 4).map((student) => (
                <div
                  key={student.id || student.email}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <Avatar name={`${student.firstName} ${student.lastName}`} size="md" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{student.email}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No students yet"
              description="Wait for students to send guidance requests."
            />
          )}
        </Card>
      </div>

      {/* Pending Guidance Requests */}
      <Card>
        <Card.Header>
          <div className="flex items-center justify-between">
            <Card.Title>
              Pending Requests
              {pendingGuidances.length > 0 && (
                <Badge variant="warning" className="ml-2">
                  {pendingGuidances.length}
                </Badge>
              )}
            </Card.Title>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/coach/guidances')}
            >
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card.Header>
        {pendingGuidances.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingGuidances.slice(0, 3).map((guidance) => (
              <GuidanceCard
                key={guidance.id}
                guidance={guidance}
                isCoach={true}
                onAccept={handleAccept}
                onReject={handleReject}
                loading={actionLoading}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Calendar}
            title="No pending requests"
            description="All caught up! Check back later for new guidance requests."
          />
        )}
      </Card>
    </div>
  );
};

export default CoachDashboard;
