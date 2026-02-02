import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import GuidanceService from '../../services/guidanceService';
import { Card, Loading, Alert, EmptyState, Badge } from '../../components/common';
import { GuidanceCard } from '../../components/student';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const CoachGuidances = () => {
  const { user } = useAuth();
  const [guidances, setGuidances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');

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

  const handleAccept = async (guidanceId) => {
    try {
      setActionLoading(true);
      await GuidanceService.acceptGuidance(user.email, guidanceId);
      setSuccess('Guidance accepted successfully!');
      fetchGuidances();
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
      fetchGuidances();
    } catch (err) {
      console.error(err);
      setError('Failed to reject guidance');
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
    { id: 'pending', label: 'Pending', count: stats.pending, icon: Clock },
    { id: 'active', label: 'Active', count: stats.active, icon: CheckCircle },
    { id: 'completed', label: 'History', count: stats.completed, icon: XCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Guidance Requests</h1>
        <p className="text-gray-600">Manage incoming requests and active guidances.</p>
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
      <div className="grid grid-cols-3 gap-4">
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
              flex items-center gap-2 px-4 py-2 font-medium text-sm border-b-2 transition-colors
              ${activeTab === tab.id
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
              }
            `}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            <Badge variant={activeTab === tab.id ? 'primary' : 'secondary'} size="sm">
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
          title={`No ${activeTab} guidances`}
          description={
            activeTab === 'pending'
              ? 'No pending requests at the moment.'
              : activeTab === 'active'
              ? 'No active guidances. Accept requests to start mentoring.'
              : 'No completed guidances yet.'
          }
        />
      )}
    </div>
  );
};

export default CoachGuidances;
