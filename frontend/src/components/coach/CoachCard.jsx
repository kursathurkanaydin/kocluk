import { useNavigate } from 'react-router-dom';
import { Card, Avatar, Badge, StarRating, Button } from '../common';
import { GraduationCap, MapPin, DollarSign } from 'lucide-react';

const CoachCard = ({ coach, onRequestGuidance }) => {
  const navigate = useNavigate();

  const {
    id,
    firstName,
    lastName,
    email,
    university,
    department,
    biography,
    price = 0,
    rate = 0,
    isAvailable,
  } = coach;

  const fullName = `${firstName || ''} ${lastName || ''}`.trim();

  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-start gap-4 mb-4">
        <Avatar name={fullName} size="xl" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
              {fullName || 'Unknown Coach'}
            </h3>
            {isAvailable !== undefined && (
              <Badge variant={isAvailable ? 'success' : 'secondary'}>
                {isAvailable ? 'Available' : 'Unavailable'}
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{email}</p>
          <div className="mt-2">
            <StarRating rating={rate || 0} size="sm" showValue />
          </div>
        </div>
      </div>

      <div className="space-y-2 flex-1">
        {university && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <GraduationCap className="w-4 h-4 text-gray-400" />
            <span className="truncate">{university}</span>
          </div>
        )}
        {department && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="truncate">{department}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400">
          <DollarSign className="w-4 h-4" />
          <span>{price?.toLocaleString() || 0} TL / month</span>
        </div>
      </div>

      {biography && (
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 line-clamp-2">
          {biography}
        </p>
      )}

      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => navigate(`/coach/${email}`)}
        >
          View Profile
        </Button>
        {onRequestGuidance && isAvailable && (
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onRequestGuidance(coach)}
          >
            Request Guidance
          </Button>
        )}
      </div>
    </Card>
  );
};

export default CoachCard;
