import { Link } from 'react-router-dom';
import {
  House,
  ArrowLeft,
  MagnifyingGlass,
  Buildings,
  Rocket,
  Heart,
  Target,
  Sparkle,
  Crown
} from '@phosphor-icons/react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full opacity-30 animate-bounce"></div>
      </div>

      <div className="max-w-lg w-full text-center relative z-10">
        <div className="mb-8 animate-fade-in">
          {/* Enhanced 404 Icon */}
          <div className="relative mb-8">
            <div className="h-32 w-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rotate-12 hover:rotate-0">
              <MagnifyingGlass className="h-16 w-16 text-white" weight="bold" />
            </div>
            <div className="absolute -top-2 -right-2 h-8 w-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Sparkle className="h-4 w-4 text-white" weight="bold" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse">
              404
            </h1>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto">
              Oops! The page you're looking for seems to have wandered off into the inventory wilderness.
              Don't worry, let's get you back on track!
            </p>
          </div>
        </div>

        <div className="space-y-6 animate-slide-up">
          {/* Enhanced Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105"
            >
              <House className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform" weight="bold" />
              <span>Go to Dashboard</span>
              <Rocket className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" weight="bold" />
            </Link>

            <button
              onClick={() => window.history.back()}
              className="group inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5 mr-3 group-hover:-translate-x-1 transition-transform" weight="bold" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Fun Suggestions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-yellow-500 mr-2" weight="bold" />
              <h3 className="text-lg font-semibold text-gray-900">Try these instead:</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <Target className="h-4 w-4 text-blue-500" />
                <span>Check your URL spelling</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Sparkle className="h-4 w-4 text-purple-500" />
                <span>Search for what you need</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Contact our support team</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Crown className="h-4 w-4 text-yellow-500" />
                <span>Explore the dashboard</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 animate-fade-in">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-2">
            <Buildings className="h-4 w-4 text-blue-500" weight="bold" />
            <span>Powered by Quantify</span>
          </div>
          <p className="text-sm text-gray-400">
            Need help? Our support team is here for you{' '}
            <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
              24/7
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
