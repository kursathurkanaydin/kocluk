import { useState, useEffect } from 'react';
import CoachService from '../../services/coachService';
import { Card, Input, TextArea, Button, Loading, Alert, Avatar, StarRating, Badge } from '../../components/common';
import { User, Mail, Phone, GraduationCap, Building, DollarSign, FileText, ToggleLeft, ToggleRight } from 'lucide-react';

const CoachProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    university: '',
    department: '',
    price: '',
    biography: '',
    isAvailable: false,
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
      const response = await CoachService.getProfile();
      setProfile(response);
      setFormData({
        firstName: response?.firstName || '',
        lastName: response?.lastName || '',
        email: response?.email || '',
        phoneNumber: response?.phoneNumber || '',
        university: response?.university || '',
        department: response?.department || '',
        price: response?.price || '',
        biography: response?.biography || '',
        isAvailable: response?.isAvailable || false,
      });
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

    try {
      setSaving(true);
      await CoachService.updateProfile({
        ...formData,
        price: parseFloat(formData.price) || 0,
        isAvailable: formData.isAvailable,
      });
      setSuccess('Profile updated successfully!');
      fetchProfile();
    } catch (err) {
      console.error(err);
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading profile..." />;
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <Avatar
          name={`${profile?.firstName || ''} ${profile?.lastName || ''}`}
          size="2xl"
          className="mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold text-gray-900">
          {profile?.firstName} {profile?.lastName}
        </h1>
        <p className="text-gray-500">{profile?.email}</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <StarRating rating={profile?.rate || 0} />
          <span className="text-gray-600">
            ({(profile?.rate || 0).toFixed(1)})
          </span>
        </div>
        <div className="mt-3">
          <Badge variant={profile?.isAvailable ? 'success' : 'secondary'}>
            {profile?.isAvailable ? 'Available' : 'Not Available'}
          </Badge>
        </div>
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

      {/* Profile Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">
                <User className="w-4 h-4 inline mr-2" />
                First Name
              </label>
              <Input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="label">Last Name</label>
              <Input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="label">
              <Mail className="w-4 h-4 inline mr-2" />
              Email
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled
              className="bg-gray-50"
            />
            <p className="text-sm text-gray-500 mt-1">Email cannot be changed.</p>
          </div>

          <div>
            <label className="label">
              <Phone className="w-4 h-4 inline mr-2" />
              Phone Number
            </label>
            <Input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">
                <GraduationCap className="w-4 h-4 inline mr-2" />
                University
              </label>
              <Input
                type="text"
                name="university"
                placeholder="e.g., Bogazici University"
                value={formData.university}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">
                <Building className="w-4 h-4 inline mr-2" />
                Department
              </label>
              <Input
                type="text"
                name="department"
                placeholder="e.g., Computer Engineering"
                value={formData.department}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="label">
              <DollarSign className="w-4 h-4 inline mr-2" />
              Monthly Price (TL)
            </label>
            <Input
              type="number"
              name="price"
              placeholder="e.g., 500"
              value={formData.price}
              onChange={handleChange}
              min="0"
            />
            <p className="text-sm text-gray-500 mt-1">
              Set your monthly guidance fee for students.
            </p>
          </div>

          {/* Availability Toggle */}
          <div>
            <label className="label mb-2">
              {formData.isAvailable ? (
                <ToggleRight className="w-4 h-4 inline mr-2 text-green-600" />
              ) : (
                <ToggleLeft className="w-4 h-4 inline mr-2 text-gray-400" />
              )}
              Availability Status
            </label>
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, isAvailable: !prev.isAvailable }))}
              className={`relative inline-flex h-10 w-full items-center justify-center rounded-lg border-2 transition-colors ${
                formData.isAvailable
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-300 bg-gray-50 text-gray-500'
              }`}
            >
              <span className="font-medium">
                {formData.isAvailable ? 'Available for New Students' : 'Not Available'}
              </span>
            </button>
            <p className="text-sm text-gray-500 mt-1">
              When available, students can send you guidance requests.
            </p>
          </div>

          <div>
            <label className="label">
              <FileText className="w-4 h-4 inline mr-2" />
              Biography
            </label>
            <TextArea
              name="biography"
              placeholder="Tell students about yourself, your experience, and your teaching style..."
              value={formData.biography}
              onChange={handleChange}
              rows={5}
              maxLength={1000}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={saving}
          >
            Save Changes
          </Button>
        </form>
      </Card>

      {/* Stats */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-4">Profile Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-primary-600">
              {profile?.students?.length || 0}
            </p>
            <p className="text-sm text-gray-500">Students</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-secondary-600">
              {(profile?.rate || 0).toFixed(1)}
            </p>
            <p className="text-sm text-gray-500">Rating</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">
              {profile?.price?.toLocaleString() || 0} TL
            </p>
            <p className="text-sm text-gray-500">Price/Month</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className={`text-2xl font-bold ${profile?.isAvailable ? 'text-green-600' : 'text-gray-400'}`}>
              {profile?.isAvailable ? 'Active' : 'Inactive'}
            </p>
            <p className="text-sm text-gray-500">Status</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CoachProfile;
