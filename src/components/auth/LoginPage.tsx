import { useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  // Phosphor icons for better visual appeal - corrected names
  Buildings,
  Shield,
  TrendUp,
  Users,
  ChartLineUp,
  X,
  CheckCircle,
  Warning,
  Sparkle,
  Rocket,
  Heart,
  Target,
  Crown,
  Lightning,
  Diamond
} from '@phosphor-icons/react';

export function LoginPage() {
  const { isAuthenticated, loginWithRedirect, error, isLoading, getAccessTokenSilently } = useAuth0();
  const [authError, setAuthError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Check for error from Auth0 redirect
  const errorFromAuth = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');

  useEffect(() => {
    if (isAuthenticated) {
      // If we're authenticated, redirect to home or the returnTo URL
      const returnTo = searchParams.get('returnTo') || '/';
      navigate(returnTo);
      return;
    }

    // Check for error from Auth0 redirect
    if (errorFromAuth) {
      setAuthError(decodeURIComponent(errorDescription || errorFromAuth));
      // Clear the URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (error) {
      console.error('Auth error:', error);
      setAuthError(error.message || 'An error occurred during authentication');
    }

    // Mark as initialized after first render
    setIsInitialized(true);
  }, [isAuthenticated, navigate, error, errorFromAuth, errorDescription, searchParams]);

  // Try to get a token silently to check if we're already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        await getAccessTokenSilently();
      } catch (e) {
        // Silent authentication failed, user needs to log in
        console.log('Silent authentication failed, user needs to log in');
      }
    };

    checkAuth();
  }, [getAccessTokenSilently]);

  const handleLogin = async () => {
    try {
      setAuthError(null);
      await loginWithRedirect({
        appState: { returnTo: searchParams.get('returnTo') || '/' },
        authorizationParams: {
          redirect_uri: window.location.origin,
          scope: 'openid profile email',
        },
      });
    } catch (err) {
      console.error('Login error:', err);
      setAuthError('Failed to initiate login. Please try again.');
    }
  };

  // Show loading state until we've checked authentication
  if (isLoading || !isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-6"></div>
            <Buildings className="h-8 w-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" weight="bold" />
          </div>
          <p className="text-gray-600 text-lg font-medium">Loading Quantify...</p>
          <div className="flex justify-center mt-2 space-x-1">
            <Sparkle className="h-4 w-4 text-blue-400 animate-pulse" />
            <Sparkle className="h-4 w-4 text-indigo-400 animate-pulse" delay={0.1} />
            <Sparkle className="h-4 w-4 text-purple-400 animate-pulse" delay={0.2} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-30"></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Side - Enhanced Branding & Features */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-12 flex-col justify-between relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:24px_24px]"></div>
          </div>

          <div className="relative z-10 flex items-center space-x-4">
            <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <Buildings className="h-8 w-8 text-blue-600" weight="bold" />
            </div>
            <div>
              <h1 className="text-white text-3xl font-bold tracking-tight">Quantify</h1>
              <p className="text-blue-100 text-base font-medium">Intelligent Inventory Management</p>
            </div>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Crown className="h-6 w-6 text-yellow-300" weight="bold" />
                <h2 className="text-white text-4xl font-bold leading-tight">
                  Smart Inventory
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                    Management
                  </span>
                </h2>
              </div>
              <p className="text-blue-100 text-xl leading-relaxed max-w-lg">
                Transform your inventory operations with AI-powered insights,
                real-time tracking, and seamless collaboration across your entire ecosystem.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="flex items-start space-x-4 group">
                <div className="h-14 w-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:bg-white/30 transition-all duration-300">
                  <TrendUp className="h-7 w-7 text-white" weight="bold" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Real-time Analytics</h3>
                  <p className="text-blue-100 leading-relaxed">Monitor stock levels and trends with live data visualization</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="h-14 w-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:bg-white/30 transition-all duration-300">
                  <Shield className="h-7 w-7 text-white" weight="bold" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Enterprise Security</h3>
                  <p className="text-blue-100 leading-relaxed">Bank-grade security with Auth0 authentication and encryption</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="h-14 w-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:bg-white/30 transition-all duration-300">
                  <Users className="h-7 w-7 text-white" weight="bold" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Team Collaboration</h3>
                  <p className="text-blue-100 leading-relaxed">Work together seamlessly with role-based access control</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="h-14 w-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:bg-white/30 transition-all duration-300">
                  <Lightning className="h-7 w-7 text-white" weight="bold" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Lightning Fast</h3>
                  <p className="text-blue-100 leading-relaxed">Optimized performance for large inventories and complex operations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-blue-100">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-300" weight="bold" />
                <span>99.9% Uptime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-green-300" weight="bold" />
                <span>Enterprise Security</span>
              </div>
            </div>
            <div className="text-xs opacity-75">
              © 2024 Quantify. Built with ❤️ for modern businesses.
            </div>
          </div>
        </div>

        {/* Right Side - Enhanced Login Form */}
        <div className="flex-1 flex items-center justify-center p-8 relative">
          <div className="w-full max-w-md space-y-8">
            {/* Enhanced Mobile Logo */}
            <div className="lg:hidden text-center animate-fade-in">
              <div className="h-20 w-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                <Buildings className="h-10 w-10 text-white" weight="bold" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Quantify</h1>
              <p className="text-gray-600 text-lg">Welcome back! Please sign in to continue.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 backdrop-blur-sm animate-slide-up">
              {authError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start animate-shake">
                  <Warning className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" weight="bold" />
                  <div className="flex-1">
                    <p className="font-semibold">Authentication Error</p>
                    <p className="mt-1 leading-relaxed">{authError}</p>
                    <button
                      onClick={() => setAuthError(null)}
                      className="mt-3 text-red-600 hover:text-red-800 text-sm font-semibold flex items-center space-x-1 transition-colors"
                    >
                      <X className="h-4 w-4" />
                      <span>Dismiss</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign in to your account</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Access your personalized inventory dashboard
                  </p>
                </div>

                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="group relative w-full flex justify-center items-center py-4 px-6 border border-transparent text-base font-semibold rounded-2xl text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02]"
                >
                  <div className="absolute left-0 inset-y-0 flex items-center pl-6">
                    <Shield className="h-5 w-5 text-blue-100 group-hover:text-white transition-colors" weight="bold" />
                  </div>
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue with Auth0</span>
                      <Rocket className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" weight="bold" />
                    </>
                  )}
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500 font-medium">Secure Authentication</span>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <div className="flex justify-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-3 w-3 text-green-500" weight="bold" />
                      <span>256-bit SSL</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Shield className="h-3 w-3 text-green-500" weight="bold" />
                      <span>Zero Trust</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-3 w-3 text-green-500" weight="bold" />
                      <span>SOC 2 Compliant</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">
                    By signing in, you agree to our{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                      Privacy Policy
                    </a>
                  </p>
                  <p className="text-xs text-gray-400 flex items-center justify-center space-x-1">
                    <span>Protected by</span>
                    <Shield className="h-3 w-3 text-blue-600" weight="bold" />
                    <span className="font-semibold text-blue-600">enterprise-grade security</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
