"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AuthModal from "./AuthModal";

export default function Header() {
  const pathname = usePathname();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 dark:bg-black/80 light:bg-white/90 dark:backdrop-blur light:backdrop-blur border-b border-white/10 dark:border-white/10 light:border-gray-200 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* COMPANY NAME ONLY */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className="text-lg font-bold dark:text-white light:text-gray-900">IQMATH TECHNOLOGIES</span>
            </a>
          </div>

          {/* NAV LINKS */}
          <nav className="hidden md:flex items-center gap-6 text-gray-300 dark:text-gray-300 light:text-gray-600">
            <a href="/" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Home</a>
            <a href="/about" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">About</a>
            <a href="/courses" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Courses</a>
            <a href="/client-stories" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Client Stories</a>
            <a href="/login" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Login</a>
            <a href="/admin" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Admin</a>
            <a href="/contact" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Contact</a>
          </nav>

          {/* AUTH BUTTONS */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-gray-300 dark:text-gray-300 light:text-gray-600">
                  Welcome, {user.fullName}
                </span>
                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-300 light:border-gray-600 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-800 light:hover:bg-gray-100 transition-colors text-gray-300 dark:text-gray-300 light:text-gray-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setAuthMode('signin');
                    setIsAuthModalOpen(true);
                  }}
                  className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-300 light:border-gray-600 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-800 light:hover:bg-gray-100 transition-colors text-gray-300 dark:text-gray-300 light:text-gray-600"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setAuthMode('signup');
                    setIsAuthModalOpen(true);
                  }}
                  className="px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-white"
                >
                  Sign Up
                </button>
              </>
            )}
            
            <a
              href="/book-intro"
              className="px-6 py-3 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Book intro call →
            </a>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
}
