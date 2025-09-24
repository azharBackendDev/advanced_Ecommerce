"use client";

import { useState, useRef, useEffect } from 'react';
import { UserData } from '../../hooks/useAuth';
import { User, ChevronDown, LogIn, Store, LayoutDashboard, LogOut } from 'lucide-react';

interface ProfileMenuProps {
  user: UserData;
  logout: () => void;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ user, logout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  let isToggling = false; // Debounce flag

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleDropdown = () => {
    if (!isToggling) {
      isToggling = true;
      setIsOpen(!isOpen);
      setTimeout(() => (isToggling = false), 300); // Match transition duration
    }
  };

  return (
    <div ref={menuRef} className="relative flex items-center space-x-3">
      {user.isLoggedIn ? (
        <div className="flex items-center space-x-3">
          <a
            href={user.isSeller ? '/dashboard' : '/seller/register'}
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-2 shadow-sm hover:shadow-md"
          >
            {user.isSeller ? (
              <>
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </>
            ) : (
              <>
                <Store className="h-4 w-4" />
                <span>Become a Seller</span>
              </>
            )}
          </a>
          <button
            onClick={toggleDropdown}
            className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 group"
          >
            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors duration-200 shadow-sm">
              <User className="h-5 w-5" />
            </div>
            <span className="text-gray-700 font-medium hidden sm:inline group-hover:text-blue-600">
              {user.name}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              } group-hover:text-blue-600`}
            />
          </button>
        </div>
      ) : (
        <div className="flex items-center space-x-3">
          <a
            href="/seller/register"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-2 shadow-sm hover:shadow-md"
          >
            <Store className="h-4 w-4" />
            <span>Become a Seller</span>
          </a>
          <a
            href="/login"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 shadow-sm hover:shadow-md"
          >
            <LogIn className="h-4 w-4" />
            <span>Login</span>
          </a>
        </div>
      )}

      {user.isLoggedIn && isOpen && (
        <div className="absolute right-0 top-12 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-10 animate-fadeIn transform transition-transform duration-200 origin-top-right">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500 truncate">{user.email}</p>
          </div>
          <div className="py-1">
            {user.isSeller && (
              <a
                href="/dashboard"
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <LayoutDashboard className="h-4 w-4 mr-3 text-gray-400" />
                <span>Dashboard</span>
              </a>
            )}
            <a
              href="/profile"
              className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              <User className="h-4 w-4 mr-3 text-gray-400" />
              <span>My Profile</span>
            </a>
          </div>
          <div className="border-t border-gray-100 mt-1 pt-1">
            <button
              onClick={logout}
              className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-gray-50 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-3" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;