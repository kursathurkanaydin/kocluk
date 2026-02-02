import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CoachService from '../services/coachService';
import CommentService from '../services/commentService';
import GuidanceService from '../services/guidanceService';
import { Card, Button, Loading, Alert, Avatar, Badge, StarRating, EmptyState } from '../components/common';
import { ReviewCard } from '../components/student';
import { GuidanceRequestModal } from '../components/coach';
import {
  ArrowLeft,
  GraduationCap,
  Building,
  DollarSign,
  Mail,
  Phone,
  MessageSquare,
} from 'lucide-react';

const CoachDetailPage = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const { user, isStudent } = useAuth();
  const [coach, setCoach] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [email]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coachRes, reviewsRes] = await Promise.all([
        CoachService.getCoachByEmail(email),
        CommentService.getCoachComments(email),
      ]);
      setCoach(coachRes);
      setReviews(reviewsRes || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load coach profile');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestGuidance = async (coachEmail, price) => {
    try {
      setRequestLoading(true);
      await GuidanceService.createGuidance(coachEmail, price);
      setSuccess('Guidance request sent successfully!');
      setShowModal(false);
    } catch (err) {
      console.error(err);
      throw err;
    } finally {
      setRequestLoading(false);
    }
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return coach?.rate || 0;
    const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    return sum / reviews.length;
  };

  if (loading) {
    return <Loading fullScreen text="Loading coach profile..." />;
  }

  if (error && !coach) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <Alert variant="error">{error}</Alert>
        <Button variant="outline" onClick={() => navigate(-1)} className="mt-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>
    );
  }

  const fullName = `${coach?.firstName || ''} ${coach?.lastName || ''}`.trim();
  const averageRating = calculateAverageRating();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {success && (
        <Alert variant="success" onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

      {/* Profile Header */}
      <Card>
        <div className="flex flex-col md:flex-row items-start gap-6">
          <Avatar name={fullName} size="2xl" />
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
              {coach?.isAvailable !== undefined && (
                <Badge variant={coach.isAvailable ? 'success' : 'secondary'}>
                  {coach.isAvailable ? 'Available' : 'Not Available'}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={averageRating} />
              <span className="text-gray-600">
                {averageRating.toFixed(1)} ({reviews.length} reviews)
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{coach?.email}</span>
              </div>
              {coach?.phoneNumber && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{coach.phoneNumber}</span>
                </div>
              )}
              {coach?.university && (
                <div className="flex items-center gap-2 text-gray-600">
                  <GraduationCap className="w-4 h-4" />
                  <span>{coach.university}</span>
                </div>
              )}
              {coach?.department && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Building className="w-4 h-4" />
                  <span>{coach.department}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-primary-600 font-semibold">
                <DollarSign className="w-4 h-4" />
                <span>{coach?.price?.toLocaleString() || 0} TL / month</span>
              </div>
            </div>

            {/* Action Button */}
            {isStudent() && coach?.isAvailable && (
              <Button
                variant="primary"
                size="lg"
                className="mt-6"
                onClick={() => setShowModal(true)}
              >
                Request Guidance
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Biography */}
      {coach?.biography && (
        <Card>
          <Card.Header>
            <Card.Title>About</Card.Title>
          </Card.Header>
          <p className="text-gray-700 whitespace-pre-line">{coach.biography}</p>
        </Card>
      )}

      {/* Students */}
      {coach?.students?.length > 0 && (
        <Card>
          <Card.Header>
            <Card.Title>Current Students ({coach.students.length})</Card.Title>
          </Card.Header>
          <div className="flex flex-wrap gap-3">
            {coach.students.map((student) => (
              <div
                key={student.id || student.email}
                className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
              >
                <Avatar name={`${student.firstName} ${student.lastName}`} size="sm" />
                <span className="text-sm font-medium text-gray-700">
                  {student.firstName} {student.lastName}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Reviews */}
      <Card>
        <Card.Header>
          <Card.Title>
            <MessageSquare className="w-5 h-5 inline mr-2" />
            Reviews ({reviews.length})
          </Card.Title>
        </Card.Header>
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                showCoach={false}
                showStudent={true}
                canEdit={false}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No reviews yet"
            description="This coach doesn't have any reviews yet."
          />
        )}
      </Card>

      {/* Guidance Request Modal */}
      <GuidanceRequestModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        coach={coach}
        onSubmit={handleRequestGuidance}
        loading={requestLoading}
      />
    </div>
  );
};

export default CoachDetailPage;
