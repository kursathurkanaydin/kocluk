import { useState, useEffect } from 'react';
import AdminService from '../../services/adminService';
import { Card, Button, Loading, Alert, Avatar, Badge, Input, EmptyState } from '../../components/common';
import { Users, Search, Trash2, UserX, UserCheck, Filter } from 'lucide-react';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, with-coach, without-coach
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm, filter]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await AdminService.getAllStudents();
      setStudents(response || []);
    } catch (err) {
      console.error(err);
      if (err.response?.status !== 204) {
        setError('Failed to load students');
      }
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    let result = [...students];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (student) =>
          student.firstName?.toLowerCase().includes(term) ||
          student.lastName?.toLowerCase().includes(term) ||
          student.email?.toLowerCase().includes(term)
      );
    }

    // Coach filter
    if (filter === 'with-coach') {
      result = result.filter((student) => student.studentCoachResponse);
    } else if (filter === 'without-coach') {
      result = result.filter((student) => !student.studentCoachResponse);
    }

    setFilteredStudents(result);
  };

  const handleDelete = async (studentId) => {
    if (!window.confirm('Are you sure you want to delete this student? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(studentId);
      await AdminService.deleteStudent(studentId);
      setSuccess('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      console.error(err);
      setError('Failed to delete student');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading students..." />;
  }

  const stats = {
    total: students.length,
    withCoach: students.filter((s) => s.studentCoachResponse).length,
    withoutCoach: students.filter((s) => !s.studentCoachResponse).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Students</h1>
        <p className="text-gray-600 dark:text-gray-400">View and manage all students on the platform.</p>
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center">
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Students</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.withCoach}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">With Coach</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{stats.withoutCoach}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Without Coach</p>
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
              variant={filter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'with-coach' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('with-coach')}
            >
              <UserCheck className="w-4 h-4 mr-1" />
              With Coach
            </Button>
            <Button
              variant={filter === 'without-coach' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('without-coach')}
            >
              <UserX className="w-4 h-4 mr-1" />
              Without Coach
            </Button>
          </div>
        </div>
      </Card>

      {/* Students List */}
      {filteredStudents.length > 0 ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Email</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Phone</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Coach</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={`${student.firstName || ''} ${student.lastName || ''}`}
                          size="sm"
                        />
                        <span className="font-medium text-gray-900 dark:text-white">
                          {student.firstName} {student.lastName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{student.email}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{student.phoneNumber || '-'}</td>
                    <td className="py-3 px-4">
                      {student.studentCoachResponse ? (
                        <Badge variant="success">
                          {student.studentCoachResponse.fullName || student.studentCoachResponse.email}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">No Coach</Badge>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(student.id)}
                        loading={deleting === student.id}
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
          title="No students found"
          description={searchTerm || filter !== 'all' ? 'Try adjusting your search or filters.' : 'No students have registered yet.'}
        />
      )}

      {/* Results count */}
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Showing {filteredStudents.length} of {students.length} students
      </p>
    </div>
  );
};

export default AdminStudents;
