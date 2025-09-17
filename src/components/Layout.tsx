import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, MapPin, User, Plane, Sparkles, Star } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-xy from-primary-100/20 via-secondary-100/20 to-accent-100/20 animate-gradient-xy"></div>
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-radial from-primary-200/30 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-radial from-secondary-200/30 to-transparent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <nav className="bg-white/90 backdrop-blur-xl border-b border-white/50 sticky top-0 z-50 shadow-travel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                <div className="relative p-3 bg-gradient-to-r from-primary-500 to-secondary-400 rounded-2xl shadow-glow group-hover:scale-110 transition-transform duration-300">
                  <Plane className="h-8 w-8 text-white drop-shadow-lg" />
                </div>
                <div className="absolute -top-1 -right-1 p-1 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full animate-bounce">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-display font-black bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 inline-block">
                  TripMate AI
                </span>
                <div className="text-sm text-gray-600 font-semibold">✨ Smart Travel Planning ✨</div>
              </div>
            </div>
            
            {user && (
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-4 px-6 py-3 bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 shadow-card hover:shadow-card-hover transition-all duration-300 group">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                      <User className="h-5 w-5 text-white drop-shadow-lg" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full flex items-center justify-center">
                      <Star className="h-2 w-2 text-white" />
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-base font-bold text-gray-900">
                      {user.user_metadata?.name || 'User'}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-3 px-6 py-3 bg-white/80 backdrop-blur-md hover:bg-red-50 rounded-2xl transition-all duration-300 hover:shadow-card border border-white/50 hover:border-red-200 group"
                >
                  <LogOut className="h-5 w-5 text-gray-600 group-hover:text-red-600 transition-colors duration-300" />
                  <span className="hidden sm:inline font-semibold text-gray-700 group-hover:text-red-600 transition-colors duration-300">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {children}
      </main>
    </div>
  );
}