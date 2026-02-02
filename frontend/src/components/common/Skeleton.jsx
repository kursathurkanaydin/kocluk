const Skeleton = ({ className = '', variant = 'text', width, height, count = 1 }) => {
  const baseClass = 'bg-gray-200 animate-pulse rounded';

  const variants = {
    text: 'h-4 rounded',
    title: 'h-6 rounded',
    avatar: 'rounded-full',
    thumbnail: 'rounded-lg',
    button: 'h-10 rounded-lg',
    card: 'rounded-xl',
  };

  const style = {
    width: width || (variant === 'avatar' ? '40px' : '100%'),
    height: height || (variant === 'avatar' ? '40px' : undefined),
  };

  const elements = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`${baseClass} ${variants[variant]} ${className}`}
      style={style}
    />
  ));

  if (count > 1) {
    return <div className="space-y-2">{elements}</div>;
  }

  return elements[0];
};

// Pre-built skeleton components
export const SkeletonCard = ({ className = '' }) => (
  <div className={`bg-white rounded-xl border border-gray-100 p-6 ${className}`}>
    <div className="flex items-start gap-4 mb-4">
      <Skeleton variant="avatar" width="48px" height="48px" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="title" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
    <Skeleton variant="text" count={3} />
    <div className="mt-4 flex gap-2">
      <Skeleton variant="button" width="100px" />
      <Skeleton variant="button" width="100px" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5, cols = 4 }) => (
  <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
    {/* Header */}
    <div className="p-4 border-b border-gray-100 flex gap-4">
      {Array.from({ length: cols }, (_, i) => (
        <Skeleton key={i} variant="text" width={`${100 / cols}%`} />
      ))}
    </div>
    {/* Rows */}
    {Array.from({ length: rows }, (_, rowIndex) => (
      <div key={rowIndex} className="p-4 border-b border-gray-50 flex gap-4 items-center">
        {Array.from({ length: cols }, (_, colIndex) => (
          <Skeleton
            key={colIndex}
            variant={colIndex === 0 ? 'avatar' : 'text'}
            width={colIndex === 0 ? '32px' : `${100 / cols}%`}
            height={colIndex === 0 ? '32px' : undefined}
          />
        ))}
      </div>
    ))}
  </div>
);

export const SkeletonList = ({ count = 3 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }, (_, index) => (
      <div
        key={index}
        className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4"
      >
        <Skeleton variant="avatar" width="40px" height="40px" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="40%" />
        </div>
        <Skeleton variant="button" width="80px" height="32px" />
      </div>
    ))}
  </div>
);

export const SkeletonStats = ({ count = 4 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton variant="text" width="60px" />
            <Skeleton variant="title" width="80px" />
          </div>
          <Skeleton variant="avatar" width="48px" height="48px" />
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;
