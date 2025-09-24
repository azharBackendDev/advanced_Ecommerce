"use client";

import { useRef, useEffect } from 'react';
import { UserData } from '../../hooks/useAuth';
import { User, ChevronDown, LayoutDashboard, UserCircle, LogOut, Store } from 'lucide-react';

interface ProfileDropdownProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  user: UserData;
  logout: () => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ isOpen, setIsOpen, user, logout }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  let isToggling = false; // Debounce flag

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, setIsOpen]);

  const toggleDropdown = () => {
    if (!isToggling) {
      isToggling = true;
      setIsOpen(!isOpen);
      setTimeout(() => (isToggling = false), 300); // Match transition duration
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center space-x-1 p-2 rounded-full hover:bg-gray-100 transition-all duration-300 ease-in-out"
        aria-label="Toggle profile menu"
      >
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-all duration-300 ease-in-out shadow-sm">
          <User className="h-4 w-4" />
        </div>
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform duration-300 ease-in-out ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-10 border border-gray-100 transform transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {user.isSeller ? (
          <a
            href="/dashboard"
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 ease-in-out"
          >
            <LayoutDashboard className="h-4 w-4 mr-2 text-gray-500" />
            Dashboard
          </a>
        ) : (
          <a
            href="/seller/register"
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 ease-in-out"
          >
            <Store className="h-4 w-4 mr-2 text-gray-500" />
            Become a Seller
          </a>
        )}
        <a
          href="/profile"
          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 ease-in-out"
        >
          <UserCircle className="h-4 w-4 mr-2 text-gray-500" />
          My Profile
        </a>
        <button
          onClick={() => {
            logout();
            setIsOpen(false);
          }}
          className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-200 ease-in-out"
        >
          <LogOut className="h-4 w-4 mr-2 text-red-500" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default ProfileDropdown;