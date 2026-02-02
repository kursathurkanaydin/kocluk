import { Sun, Moon } from 'lucide-react';
import useDarkMode from '../../hooks/useDarkMode';

const ThemeToggle = ({ className = '' }) => {
  const { isDarkMode, toggle } = useDarkMode();

  return (
    <button
      onClick={toggle}
      className={`
        p-2 rounded-lg transition-colors duration-200
        hover:bg-gray-100 dark:hover:bg-gray-800
        text-gray-600 dark:text-gray-300
        ${className}
      `}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDarkMode ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
};

export default ThemeToggle;
