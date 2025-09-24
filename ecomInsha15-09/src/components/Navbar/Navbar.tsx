"use client";

import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, LogIn, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import ProfileMenu from './ProfileMenu';
import MobileMenu from './MobileMenu';
import ProfileDropdown from './ProfileDropdown';
import FullScreenSearch from './FullScreenSearch';
import NavbarSkeleton from './NavbarSkeleton';


const Navbar = ()   => {

  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const cartCount = 3; // TODO: Replace with useCart hook or prop


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

  const loading = false; // TODO: Replace with useAuth hook or prop
  if (loading) {
    return <NavbarSkeleton />;
  }


  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ease-in-out ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <a
                href="/"
                className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              >
                BrandName
              </a>
            </div>

            {/* Right Section: Mobile */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={toggleSearch}
                className="p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out"
                aria-label="Full screen search"
              >
                <Search className="h-5 w-5" />
              </button>
              <a
                href="/cart"
                className="p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out relative"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              </a>
              {user.isLoggedIn ? (
                <ProfileDropdown
                  isOpen={isProfileOpen}
                  setIsOpen={setIsProfileOpen}
                  user={user}
                  logout={logout}
                />
              ) : (
                <a
                  href="/login"
                  className="flex items-center space-x-1 p-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out"
                >
                  <LogIn className="h-5 w-5" />
                  <span>Login</span>
                </a>
              )}
            </div>

            {/* Right Section: Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={toggleSearch}
                className="flex items-center px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-200 ease-in-out w-48"
                aria-label="Search products"
              >
                <Search className="h-4 w-4 text-gray-500 mr-2" />
                <span className="text-gray-500 text-sm">Search products...</span>
              </button>
              <a
                href="/products"
                className="px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out"
              >
                Products
              </a>
              <a
                href="/categories"
                className="px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 ease-in-out"
              >
                Categories
              </a>
              <a
                href="/cart"
                className="p-2 text-gray-700 hover:text-blue-600 transition-all duration-200 ease-in-out relative"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              </a>
              <ProfileMenu user={user} logout={logout} />
            </div>
          </div>
        </div>
        <hr className="w-full h-[2px] bg-gray-100 mt-3" />
      </nav>
      <MobileMenu isOpen={isOpen} closeMenu={() => setIsOpen(false)} user={user} logout={logout} />
      {isSearchOpen && (
        <FullScreenSearch closeSearch={() => setIsSearchOpen(false)} />
      )}
    </>
  );
};

export default Navbar;