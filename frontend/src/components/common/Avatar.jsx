import { User } from 'lucide-react';

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-24 h-24 text-2xl',
};

const Avatar = ({
  src,
  alt,
  name,
  size = 'md',
  className = '',
}) => {
  const getInitials = (name) => {
    if (!name) return '';
    const parts = name.split(' ');
    return parts
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const initials = getInitials(name);

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={`
          ${sizes[size]}
          rounded-full object-cover
          ${className}
        `}
      />
    );
  }

  if (initials) {
    return (
      <div
        className={`
          ${sizes[size]}
          rounded-full bg-primary-100 text-primary-700
          flex items-center justify-center font-medium
          ${className}
        `}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`
        ${sizes[size]}
        rounded-full bg-gray-100 text-gray-400
        flex items-center justify-center
        ${className}
      `}
    >
      <User className="w-1/2 h-1/2" />
    </div>
  );
};

export default Avatar;
