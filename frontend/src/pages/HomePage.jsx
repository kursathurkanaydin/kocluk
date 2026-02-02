import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Card, PageMeta } from '../components/common';
import {
  GraduationCap,
  Users,
  Target,
  Star,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const HomePage = () => {
  // SEO
  const pageTitle = 'Home';
  const pageDescription = 'Connect students with experienced coaches for educational guidance. Find your perfect mentor and achieve your academic goals.';
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: Users,
      title: 'Find Expert Coaches',
      description: 'Connect with experienced coaches from top universities who can guide your journey.',
    },
    {
      icon: Target,
      title: 'Set Your Goals',
      description: 'Define your educational targets and track your progress towards achieving them.',
    },
    {
      icon: Star,
      title: 'Read Reviews',
      description: 'Make informed decisions by reading reviews from other students.',
    },
    {
      icon: CheckCircle,
      title: 'Track Progress',
      description: 'Manage your tasks and stay organized with built-in todo lists.',
    },
  ];

  const handleGetStarted = () => {
    if (isAuthenticated()) {
      if (user?.role === 'STUDENT') {
        navigate('/student/dashboard');
      } else if (user?.role === 'COACH') {
        navigate('/coach/dashboard');
      } else {
        navigate('/admin/dashboard');
      }
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="min-h-screen">
      <PageMeta title={pageTitle} description={pageDescription} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <GraduationCap className="w-16 h-16" />
              <h1 className="text-5xl font-bold">Kocluk</h1>
            </div>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
              Connect with experienced coaches, set your educational goals, and achieve success together.
              Your journey to academic excellence starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                onClick={handleGetStarted}
                className="min-w-[200px]"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              {!isAuthenticated() && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/login')}
                  className="min-w-[200px] border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform provides all the tools and connections you need to reach your educational goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Create Your Account
              </h3>
              <p className="text-gray-600">
                Sign up as a student or coach and complete your profile with your details.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Find Your Coach
              </h3>
              <p className="text-gray-600">
                Browse through experienced coaches, read reviews, and send guidance requests.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Start Your Journey
              </h3>
              <p className="text-gray-600">
                Set your goals, track your progress, and achieve success with your coach's guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-100 max-w-2xl mx-auto mb-8">
            Join thousands of students who have achieved their goals with the help of our coaches.
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={handleGetStarted}
          >
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <GraduationCap className="w-8 h-8 text-primary-400" />
              <span className="text-xl font-bold text-white">Kocluk</span>
            </div>
            <p className="text-sm">
              &copy; {new Date().getFullYear()} Kocluk. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
