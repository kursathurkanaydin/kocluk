import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Target,
  CheckSquare,
  MessageSquare,
  Settings,
  Calendar,
  BookOpen,
  Star,
} from 'lucide-react';

const studentNavItems = [
  { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/student/coaches', icon: Users, label: 'Find Coaches' },
  { path: '/student/guidances', icon: Calendar, label: 'My Guidances' },
  { path: '/student/target', icon: Target, label: 'My Target' },
  { path: '/student/tasks', icon: CheckSquare, label: 'Tasks' },
  { path: '/student/reviews', icon: Star, label: 'My Reviews' },
];

const coachNavItems = [
  { path: '/coach/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/coach/students', icon: Users, label: 'My Students' },
  { path: '/coach/guidances', icon: Calendar, label: 'Guidance Requests' },
  { path: '/coach/reviews', icon: MessageSquare, label: 'Reviews' },
  { path: '/coach/profile', icon: BookOpen, label: 'My Profile' },
];

const adminNavItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/users', icon: Users, label: 'All Users' },
  { path: '/admin/students', icon: BookOpen, label: 'Students' },
  { path: '/admin/coaches', icon: Star, label: 'Coaches' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const getNavItems = () => {
    switch (user?.role) {
      case 'STUDENT':
        return studentNavItems;
      case 'COACH':
        return coachNavItems;
      case 'ADMIN':
        return adminNavItems;
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700
          transform transition-transform duration-200 z-40
          lg:transform-none lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg font-medium
                transition-colors duration-200
                ${isActive
                  ? 'bg-primary-50 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
