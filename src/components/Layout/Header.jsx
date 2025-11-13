import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import useNotificationStore from '../../store/notificationStore';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { unreadCount } = useNotificationStore();

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      logout();
      navigate('/login');
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">Admin Panel</h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/forms"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Form Builder
            </Link>
            <Link
              to="/media"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Media Manager
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Link
              to="/notifications"
              className="relative p-2 text-gray-600 hover:text-primary transition-colors"
            >
              <FiBell size={24} />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 bg-error text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>

            {/* User menu */}
            <div className="flex items-center space-x-2">
              <FiUser className="text-gray-600" size={20} />
              <span className="text-sm font-medium text-gray-700">
                {user?.name}
              </span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-white bg-error hover:bg-red-600 rounded-lg transition-colors"
            >
              <FiLogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;