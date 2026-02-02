import { useState, useEffect } from 'react';
import CoachService from '../../services/coachService';
import GuidanceService from '../../services/guidanceService';
import { Card, Input, Button, Loading, Alert, EmptyState } from '../../components/common';
import { CoachCard, GuidanceRequestModal } from '../../components/coach';
import { Search, Filter, Users, X } from 'lucide-react';

const FindCoaches = () => {
  const [coaches, setCoaches] = useState([]);
  const [filteredCoaches, setFilteredCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    university: '',
    department: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [requestLoading, setRequestLoading] = useState(false);

  useEffect(() => {
    fetchCoaches();
  }, []);

  useEffect(() => {
    filterCoaches();
  }, [coaches, searchTerm, filters]);

  const fetchCoaches = async () => {
    try {
      setLoading(true);
      const response = await CoachService.getAllCoaches();
      setCoaches(response || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load coaches');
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

    // University filter
    if (filters.university) {
      result = result.filter((coach) =>
        coach.university?.toLowerCase().includes(filters.university.toLowerCase())
      );
    }

    // Department filter
    if (filters.department) {
      result = result.filter((coach) =>
        coach.department?.toLowerCase().includes(filters.department.toLowerCase())
      );
    }

    setFilteredCoaches(result);
  };

  const handleRequestGuidance = async (coachEmail, price) => {
    try {
      setRequestLoading(true);
      await GuidanceService.createGuidance(coachEmail, price);
      setSuccess('Guidance request sent successfully!');
      setSelectedCoach(null);
    } catch (err) {
      console.error(err);
      throw err;
    } finally {
      setRequestLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({ university: '', department: '' });
  };

  const hasActiveFilters = searchTerm || filters.university || filters.department;

  if (loading) {
    return <Loading fullScreen text="Loading coaches..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Find Coaches</h1>
        <p className="text-gray-600 dark:text-gray-400">Discover experienced coaches to guide your journey.</p>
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

      {/* Search and Filter */}
      <Card padding="sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name, university, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </Button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="University"
              placeholder="Filter by university"
              value={filters.university}
              onChange={(e) => setFilters({ ...filters, university: e.target.value })}
            />
            <Input
              label="Department"
              placeholder="Filter by department"
              value={filters.department}
              onChange={(e) => setFilters({ ...filters, department: e.target.value })}
            />
          </div>
        )}

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-500 dark:text-gray-400">Active filters:</span>
            {searchTerm && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                "{searchTerm}"
                <button onClick={() => setSearchTerm('')}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.university && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                University: {filters.university}
                <button onClick={() => setFilters({ ...filters, university: '' })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.department && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                Department: {filters.department}
                <button onClick={() => setFilters({ ...filters, department: '' })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear all
            </Button>
          </div>
        )}
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600 dark:text-gray-400">
          Showing {filteredCoaches.length} of {coaches.length} coaches
        </p>
      </div>

      {/* Coaches Grid */}
      {filteredCoaches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoaches.map((coach) => (
            <CoachCard
              key={coach.id || coach.email}
              coach={coach}
              onRequestGuidance={setSelectedCoach}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="No coaches found"
          description={
            hasActiveFilters
              ? 'Try adjusting your filters to find more coaches.'
              : 'There are no coaches available at the moment.'
          }
          action={hasActiveFilters ? clearFilters : undefined}
          actionLabel={hasActiveFilters ? 'Clear Filters' : undefined}
        />
      )}

      {/* Guidance Request Modal */}
      <GuidanceRequestModal
        isOpen={!!selectedCoach}
        onClose={() => setSelectedCoach(null)}
        coach={selectedCoach}
        onSubmit={handleRequestGuidance}
        loading={requestLoading}
      />
    </div>
  );
};

export default FindCoaches;
