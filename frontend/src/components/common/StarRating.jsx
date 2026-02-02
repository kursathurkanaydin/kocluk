import { Star } from 'lucide-react';

const StarRating = ({
  rating,
  maxRating = 5,
  size = 'md',
  editable = false,
  onChange,
  showValue = false,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleClick = (index) => {
    if (editable && onChange) {
      onChange(index + 1);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => handleClick(index)}
          disabled={!editable}
          className={`
            ${editable ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
            disabled:cursor-default
          `}
        >
          <Star
            className={`
              ${sizeClasses[size]}
              ${index < rating
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300 dark:text-gray-600'
              }
            `}
          />
        </button>
      ))}
      {showValue && (
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;
