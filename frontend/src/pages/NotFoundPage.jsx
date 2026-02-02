import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 opacity-20">404</h1>
          <div className="relative -mt-16">
            <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center mx-auto">
              <Search className="w-12 h-12 text-primary-600" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. Perhaps you've mistyped the URL or the page has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium border border-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">You might want to check out:</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              Home
            </Link>
            <Link to="/login" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              Login
            </Link>
            <Link to="/register" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
