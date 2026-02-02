import { Card, Avatar, StarRating, Button } from '../common';
import { Calendar, Edit2, Trash2 } from 'lucide-react';

const ReviewCard = ({
  review,
  showCoach = true,
  showStudent = false,
  onEdit,
  onDelete,
  canEdit = false,
}) => {
  const {
    id,
    content,
    rating,
    studentMail,
    coachMail,
    createdAt,
  } = review;

  const displayEmail = showCoach ? coachMail : studentMail;
  const displayLabel = showCoach ? 'Coach' : 'Student';

  return (
    <Card className="h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={displayEmail} size="md" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{displayLabel}</p>
            <p className="font-medium text-gray-900 dark:text-white">{displayEmail}</p>
          </div>
        </div>
        <StarRating rating={rating || 0} size="sm" />
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-4">{content}</p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>
            {createdAt
              ? new Date(createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })
              : 'N/A'}
          </span>
        </div>

        {canEdit && (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit?.(review)}
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete?.(id)}
              className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ReviewCard;
