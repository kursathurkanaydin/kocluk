import { Loader2 } from 'lucide-react';

const Loading = ({
  size = 'md',
  fullScreen = false,
  text = 'Loading...',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900 bg-opacity-80 dark:bg-opacity-80 z-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className={`${sizeClasses[size]} text-primary-600 dark:text-primary-400 animate-spin`} />
          {text && <p className="text-gray-600 dark:text-gray-400 font-medium">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-8">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className={`${sizeClasses[size]} text-primary-600 dark:text-primary-400 animate-spin`} />
        {text && <p className="text-gray-600 dark:text-gray-400 font-medium">{text}</p>}
      </div>
    </div>
  );
};

export default Loading;
