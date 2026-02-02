import { forwardRef } from 'react';

const TextArea = forwardRef(({
  label,
  error,
  helperText,
  rows = 4,
  className = '',
  required = false,
  maxLength,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        maxLength={maxLength}
        className={`
          w-full px-4 py-3 border rounded-lg
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:border-transparent
          bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 resize-none
          ${error
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500'
          }
          ${className}
        `}
        {...props}
      />
      <div className="flex justify-between mt-1">
        {(error || helperText) && (
          <p className={`text-sm ${error ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
            {error || helperText}
          </p>
        )}
        {maxLength && (
          <p className="text-sm text-gray-400 ml-auto">
            {props.value?.length || 0}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
});

TextArea.displayName = 'TextArea';

export default TextArea;
