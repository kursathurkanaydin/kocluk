import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import CommentService from '../../services/commentService';
import { Card, Loading, Alert, EmptyState, StarRating } from '../../components/common';
import { ReviewCard } from '../../components/student';
import { Star, MessageSquare } from 'lucide-react';

const CoachReviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, [user?.email]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await CommentService.getCoachComments(user?.email);
      setReviews(response || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    return sum / reviews.length;
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((review) => {
      if (review.rating >= 1 && review.rating <= 5) {
        distribution[review.rating]++;
      }
    });
    return distribution;
  };

  if (loading) {
    return <Loading fullScreen text="Loading reviews..." />;
  }

  const averageRating = calculateAverageRating();
  const distribution = getRatingDistribution();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Reviews</h1>
        <p className="text-gray-600">See what your students say about you.</p>
      </div>

      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Average Rating */}
        <Card className="text-center">
          <div className="mb-2">
            <span className="text-5xl font-bold text-gray-900">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-2xl text-gray-400">/5</span>
          </div>
          <StarRating rating={averageRating} size="lg" />
          <p className="text-gray-500 mt-2">
            Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
          </p>
        </Card>

        {/* Rating Distribution */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = distribution[rating];
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;

              return (
                <div key={rating} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm text-gray-600">{rating}</span>
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Reviews List */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          All Reviews ({reviews.length})
        </h2>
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
            description="Reviews from your students will appear here."
          />
        )}
      </div>
    </div>
  );
};

export default CoachReviews;
