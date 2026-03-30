import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, userRole, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (userRole === 'applicant') return '/applicant/dashboard';
    if (userRole === 'employer') return '/employer/dashboard';
    if (userRole === 'admin') return '/admin/dashboard';
    return '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/Sureserveplus_logo-removebg-preview.png" alt="Sure Serve Plus" className="h-12 w-auto" />
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-orange-600 transition">
                Home
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-orange-600 transition">
                About Us
              </Link>
              <Link to="/services" className="text-gray-700 hover:text-orange-600 transition">
                Services
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-600 transition">
                Contact
              </Link>

              {user ? (
                <div className="flex items-center space-x-4">
                  <Link
                    to={getDashboardLink()}
                    className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition"
                  >
                    <User className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-orange-600 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block text-gray-700 hover:text-orange-600 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 hover:text-orange-600 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/services"
              className="block text-gray-700 hover:text-orange-600 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 hover:text-orange-600 transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            {user ? (
              <>
                <Link
                  to={getDashboardLink()}
                  className="block text-gray-700 hover:text-orange-600 transition py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 hover:text-red-600 transition py-2"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-gray-700 hover:text-orange-600 transition py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </nav>

      <main>{children}</main>

      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sure Serve Plus</h3>
              <p className="text-gray-400 text-sm">
                Reliable Service, Delivered with Confidence
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/about" className="block text-gray-400 hover:text-white transition text-sm">
                  About Us
                </Link>
                <Link to="/services" className="block text-gray-400 hover:text-white transition text-sm">
                  Services
                </Link>
                <Link to="/contact" className="block text-gray-400 hover:text-white transition text-sm">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Applicants</h4>
              <div className="space-y-2">
                <Link to="/signup" className="block text-gray-400 hover:text-white transition text-sm">
                  Join Our Team
                </Link>
                <Link to="/login" className="block text-gray-400 hover:text-white transition text-sm">
                  Applicant Login
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Employers</h4>
              <div className="space-y-2">
                <Link to="/signup" className="block text-gray-400 hover:text-white transition text-sm">
                  Hire Now
                </Link>
                <Link to="/login" className="block text-gray-400 hover:text-white transition text-sm">
                  Employer Login
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 Sure Serve Plus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
