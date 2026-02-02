import { useState, useEffect } from 'react';
import StudentService from '../../services/studentService';
import TargetService from '../../services/targetService';
import { Card, Input, Button, Loading, Alert } from '../../components/common';
import { Target, GraduationCap, Building, Trophy } from 'lucide-react';

const StudentTarget = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    university: '',
    department: '',
    rank: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await StudentService.getProfile();
      setProfile(response);
      if (response?.targetResponse) {
        setFormData({
          university: response.targetResponse.university || '',
          department: response.targetResponse.department || '',
          rank: response.targetResponse.rank || '',
        });
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.university || !formData.department || !formData.rank) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setSaving(true);
      const targetData = {
        university: formData.university,
        department: formData.department,
        rank: parseInt(formData.rank, 10),
      };

      if (profile?.targetResponse?.id) {
        await TargetService.updateTarget(
          profile.targetResponse.id,
          targetData.university,
          targetData.department,
          targetData.rank
        );
      } else {
        await TargetService.createTarget(
          targetData.university,
          targetData.department,
          targetData.rank
        );
      }

      setSuccess('Target saved successfully!');
      fetchProfile();
    } catch (err) {
      console.error(err);
      setError('Failed to save target');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading target..." />;
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
          <Target className="w-8 h-8 text-primary-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Set Your Target</h1>
        <p className="text-gray-600 mt-1">
          Define your educational goals to track your progress.
        </p>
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

      {/* Current Target Display */}
      {profile?.targetResponse && (
        <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
          <h3 className="font-semibold text-gray-900 mb-4">Current Target</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">University</p>
                <p className="font-medium">{profile.targetResponse.university}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Building className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="font-medium">{profile.targetResponse.department}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">Target Rank</p>
                <p className="font-medium">#{profile.targetResponse.rank}</p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">
              <GraduationCap className="w-4 h-4 inline mr-2" />
              Target University
            </label>
            <Input
              type="text"
              name="university"
              placeholder="e.g., Bogazici University"
              value={formData.university}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="label">
              <Building className="w-4 h-4 inline mr-2" />
              Target Department
            </label>
            <Input
              type="text"
              name="department"
              placeholder="e.g., Computer Engineering"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="label">
              <Trophy className="w-4 h-4 inline mr-2" />
              Target Rank
            </label>
            <Input
              type="number"
              name="rank"
              placeholder="e.g., 1000"
              value={formData.rank}
              onChange={handleChange}
              min="1"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter your target exam ranking to get into your desired program.
            </p>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={saving}
          >
            {profile?.targetResponse ? 'Update Target' : 'Save Target'}
          </Button>
        </form>
      </Card>

      {/* Tips */}
      <Card className="bg-gray-50">
        <h3 className="font-semibold text-gray-900 mb-3">Tips for Setting Your Target</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></span>
            Research your desired university's previous year's acceptance rankings.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></span>
            Set a realistic but challenging target to keep yourself motivated.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></span>
            Update your target as you progress and achieve milestones.
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default StudentTarget;
