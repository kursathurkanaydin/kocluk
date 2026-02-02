import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import GuidanceService from '../../services/guidanceService';
import StudentService from '../../services/studentService';
import { Card, Loading, Alert, EmptyState, Badge } from '../../components/common';
import { GuidanceCard } from '../../components/student';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const StudentGuidances = () => {
  const { user } = useAuth();
  const [guidances, setGuidances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchGuidances();
  }, []);

  const fetchGuidances = async () => {
    try {
      setLoading(true);
      const response = await GuidanceService.getUserGuidances();
      setGuidances(Array.isArray(response) ? response : []);
    } catch (err) {
      console.error(err);
      setError('Failed to load guidances');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (guidanceId) => {
    try {
      setActionLoading(true);
      await GuidanceService.cancelGuidance(user.email, guidanceId);
      setSuccess('Guidance cancelled successfully');
      fetchGuidances();
    } catch (err) {
      console.error(err);
      setError('Failed to cancel guidance');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEndGuidance = async () => {
    if (!window.confirm('Are you sure you want to end this guidance? This will remove your coach.')) {
      return;
    }
    try {
      setActionLoading(true);
      await StudentService.cancelCoach();
      setSuccess('Guidance ended successfully');
      fetchGuidances();
    } catch (err) {
      console.error(err);
      setError('Failed to end guidance');
    } finally {
      setActionLoading(false);
    }
  };

  const filterGuidances = () => {
    switch (activeTab) {
      case 'pending':
        return guidances.filter((g) => g.status === 'PENDING');
      case 'active':
        return guidances.filter((g) => g.status === 'ACCEPTED');
      case 'completed':
        return guidances.filter((g) => ['REJECTED', 'CANCELLED'].includes(g.status));
      default:
        return guidances;
    }
  };

  const filteredGuidances = filterGuidances();

  const stats = {
    total: guidances.length,
    pending: guidances.filter((g) => g.status === 'PENDING').length,
    active: guidances.filter((g) => g.status === 'ACCEPTED').length,
    completed: guidances.filter((g) => ['REJECTED', 'CANCELLED'].includes(g.status)).length,
  };

  if (loading) {
    return <Loading fullScreen text="Loading guidances..." />;
  }

  const tabs = [
    { id: 'all', label: 'All', count: stats.total },
    { id: 'pending', label: 'Pending', count: stats.pending },
    { id: 'active', label: 'Active', count: stats.active },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Guidances</h1>
        <p className="text-gray-600">Manage your guidance requests and active sessions.</p>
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
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="p-2 bg-gray-100 rounded-lg w-fit mx-auto mb-2">
            <Calendar className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500">Total</p>
        </Card>
        <Card className="text-center">
          <div className="p-2 bg-yellow-100 rounded-lg w-fit mx-auto mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
          <p className="text-sm text-gray-500">Pending</p>
        </Card>
        <Card className="text-center">
          <div className="p-2 bg-green-100 rounded-lg w-fit mx-auto mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
          <p className="text-sm text-gray-500">Active</p>
        </Card>
        <Card className="text-center">
          <div className="p-2 bg-gray-100 rounded-lg w-fit mx-auto mb-2">
            <XCircle className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
          <p className="text-sm text-gray-500">Completed</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2 font-medium text-sm border-b-2 transition-colors
              ${activeTab === tab.id
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
              }
            `}
          >
            {tab.label}
            <Badge variant="secondary" size="sm" className="ml-2">
              {tab.count}
            </Badge>
          </button>
        ))}
      </div>

      {/* Guidances List */}
      {filteredGuidances.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGuidances.map((guidance) => (
            <GuidanceCard
              key={guidance.id}
              guidance={guidance}
              isCoach={false}
              onCancel={handleCancel}
              onEndGuidance={guidance.status === 'ACCEPTED' ? handleEndGuidance : undefined}
              loading={actionLoading}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Calendar}
          title="No guidances found"
          description={
            activeTab === 'all'
              ? "You haven't requested any guidances yet. Find a coach to get started!"
              : `No ${activeTab} guidances at the moment.`
          }
        />
      )}
    </div>
  );
};

export default StudentGuidances;
