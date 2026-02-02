import { useState, useEffect } from 'react';
import CoachService from '../../services/coachService';
import { Card, Loading, Alert, Avatar, EmptyState, Input } from '../../components/common';
import { Users, Mail, Search } from 'lucide-react';

const CoachStudents = () => {
  const [profile, setProfile] = useState(null);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await CoachService.getProfile();
      setProfile(response);
      setStudents(response?.students || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    if (!searchTerm) {
      setFilteredStudents(students);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = students.filter(
      (student) =>
        student.firstName?.toLowerCase().includes(term) ||
        student.lastName?.toLowerCase().includes(term) ||
        student.email?.toLowerCase().includes(term)
    );
    setFilteredStudents(filtered);
  };

  if (loading) {
    return <Loading fullScreen text="Loading students..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Students</h1>
        <p className="text-gray-600 dark:text-gray-400">View and manage your current students.</p>
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Stats */}
      <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/30 dark:to-secondary-900/30 border-primary-200 dark:border-primary-700">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
            <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Active Students</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{students.length}</p>
          </div>
        </div>
      </Card>

      {/* Search */}
      {students.length > 0 && (
        <Card padding="sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search students by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>
      )}

      {/* Students List */}
      {filteredStudents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => (
            <Card key={student.id || student.email} hover>
              <div className="flex items-start gap-4">
                <Avatar
                  name={`${student.firstName} ${student.lastName}`}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                    {student.firstName} {student.lastName}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{student.email}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : students.length > 0 ? (
        <EmptyState
          icon={Search}
          title="No students found"
          description="Try adjusting your search term."
        />
      ) : (
        <EmptyState
          icon={Users}
          title="No students yet"
          description="Students will appear here once they start guidance with you."
        />
      )}
    </div>
  );
};

export default CoachStudents;
