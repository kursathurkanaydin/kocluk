import { Card, Badge, Button, Avatar } from '../common';
import { Calendar, DollarSign, User } from 'lucide-react';

const statusColors = {
  PENDING: 'warning',
  ACCEPTED: 'success',
  REJECTED: 'danger',
  CANCELLED: 'secondary',
};

const statusLabels = {
  PENDING: 'Pending',
  ACCEPTED: 'Active',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
};

const GuidanceCard = ({
  guidance,
  isCoach = false,
  onAccept,
  onReject,
  onCancel,
  onEndGuidance,
  loading = false,
}) => {
  const {
    id,
    studentEmail,
    coachEmail,
    price,
    status,
    createdAt,
  } = guidance;

  const displayEmail = isCoach ? studentEmail : coachEmail;
  const displayLabel = isCoach ? 'Student' : 'Coach';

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
        <Badge variant={statusColors[status] || 'secondary'}>
          {statusLabels[status] || status}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span>{price?.toLocaleString() || 0} TL / month</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>
            {createdAt
              ? new Date(createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : 'N/A'}
          </span>
        </div>
      </div>

      {/* Actions based on status and role */}
      {status === 'PENDING' && (
        <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
          {isCoach ? (
            <>
              <Button
                variant="success"
                size="sm"
                className="flex-1"
                onClick={() => onAccept?.(id)}
                loading={loading}
              >
                Accept
              </Button>
              <Button
                variant="danger"
                size="sm"
                className="flex-1"
                onClick={() => onReject?.(id)}
                loading={loading}
              >
                Reject
              </Button>
            </>
          ) : (
            <Button
              variant="danger"
              size="sm"
              fullWidth
              onClick={() => onCancel?.(id)}
              loading={loading}
            >
              Cancel Request
            </Button>
          )}
        </div>
      )}

      {status === 'ACCEPTED' && !isCoach && onEndGuidance && (
        <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
          <Button
            variant="danger"
            size="sm"
            fullWidth
            onClick={() => onEndGuidance?.()}
            loading={loading}
          >
            End Guidance
          </Button>
        </div>
      )}
    </Card>
  );
};

export default GuidanceCard;
