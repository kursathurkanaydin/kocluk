import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import StudentService from '../../services/studentService';
import CommentService from '../../services/commentService';
import { Card, Button, Loading, Alert, EmptyState, Modal, TextArea, StarRating } from '../../components/common';
import { ReviewCard } from '../../components/student';
import { Star, Plus } from 'lucide-react';

const StudentReviews = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    content: '',
    rating: 5,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const profileRes = await StudentService.getProfile();
      setProfile(profileRes);

      // If student has a coach, fetch reviews for that coach
      if (profileRes?.studentCoachResponse?.email) {
        const reviewsRes = await CommentService.getCoachComments(profileRes.studentCoachResponse.email);
        // Filter to only show this student's reviews
        const myReviews = (reviewsRes || []).filter(r => r.studentMail === user?.email);
        setReviews(myReviews);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (review = null) => {
    if (review) {
      setEditingReview(review);
      setFormData({
        content: review.content,
        rating: review.rating,
      });
    } else {
      setEditingReview(null);
      setFormData({ content: '', rating: 5 });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingReview(null);
    setFormData({ content: '', rating: 5 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.content.trim()) {
      setError('Please enter a review');
      return;
    }

    try {
      setSaving(true);
      if (editingReview) {
        await CommentService.updateComment(
          editingReview.id,
          formData.content,
          formData.rating
        );
        setSuccess('Review updated successfully!');
      } else {
        await CommentService.createComment(
          formData.content,
          formData.rating,
          profile.studentCoachResponse.email
        );
        setSuccess('Review submitted successfully!');
      }
      handleCloseModal();
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to save review');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      await CommentService.deleteComment(reviewId);
      setSuccess('Review deleted successfully!');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Failed to delete review');
    }
  };

  if (loading) {
    return <Loading fullScreen text="Loading reviews..." />;
  }

  const hasCoach = !!profile?.studentCoachResponse;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Reviews</h1>
          <p className="text-gray-600">Manage your reviews for your coach.</p>
        </div>
        {hasCoach && reviews.length === 0 && (
          <Button variant="primary" onClick={() => handleOpenModal()}>
            <Plus className="w-5 h-5 mr-2" />
            Write Review
          </Button>
        )}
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

      {/* Coach Info */}
      {hasCoach && (
        <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Your Coach</p>
              <h3 className="text-lg font-semibold text-gray-900">
                {profile.studentCoachResponse.fullName || profile.studentCoachResponse.email}
              </h3>
              <p className="text-sm text-gray-500">{profile.studentCoachResponse.email}</p>
            </div>
            {reviews.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => handleOpenModal()}>
                <Plus className="w-4 h-4 mr-1" />
                Add Another Review
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Reviews List */}
      {hasCoach ? (
        reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                showCoach={true}
                canEdit={true}
                onEdit={handleOpenModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Star}
            title="No reviews yet"
            description="Share your experience with your coach by writing a review."
            action={() => handleOpenModal()}
            actionLabel="Write Review"
          />
        )
      ) : (
        <EmptyState
          icon={Star}
          title="No coach assigned"
          description="You need to have an active guidance with a coach to write reviews."
        />
      )}

      {/* Review Modal */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingReview ? 'Edit Review' : 'Write a Review'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label mb-2">Rating</label>
            <StarRating
              rating={formData.rating}
              editable
              onChange={(rating) => setFormData({ ...formData, rating })}
              size="lg"
            />
          </div>

          <TextArea
            label="Your Review"
            placeholder="Share your experience with your coach..."
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            rows={4}
            maxLength={400}
            required
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={handleCloseModal} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editingReview ? 'Update Review' : 'Submit Review'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentReviews;
