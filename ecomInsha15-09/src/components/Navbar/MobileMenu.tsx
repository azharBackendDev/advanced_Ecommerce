"use client";

import { useState, useEffect } from 'react';
import { UserData } from '../../hooks/useAuth';
import {
  Home,
  ShoppingBag,
  Heart,
  CreditCard,
  User,
  Settings,
  Search,
  Store,
  LogIn,
  LogOut,
  LayoutDashboard,
  Laptop,
  Shirt,
  Home as HomeIcon,
  Book,
  Dumbbell,
  ToyBrick,
  HeartPulse,
  Droplet,
  X,
} from 'lucide-react';
import SearchBar from './SearchBar';

interface MobileMenuProps {
  isOpen: boolean;
  closeMenu: () => void;
  user: UserData;
  logout: () => void;
}

interface Category {
  name: string;
  slug: string;
  image: string;
  icon: React.ReactNode;
}

const CATEGORIES: Category[] = [
  {
    name: 'ecom',
    slug: 'ecom',
    image: '/categoryImg/ecom.png',
    icon: <Laptop className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'book',
    slug: 'book',
    image: '/categoryImg/book.png',
    icon: <Book className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'beauty',
    slug: 'beauty',
    image: '/categoryImg/beauty.png',
    icon: <Droplet className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'health',
    slug: 'health',
    image: '/categoryImg/health.png',
    icon: <HeartPulse className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'kitchen',
    slug: 'kitchen',
    image: '/categoryImg/kitchen.png',
    icon: <HomeIcon className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'sports',
    slug: 'sports',
    image: '/categoryImg/sports.png',
    icon: <Dumbbell className="h-5 w-5 mr-2 text-blue-500" />,
  },
  {
    name: 'toys',
    slug: 'toys',
    image: '/categoryImg/toys.png',
    icon: <ToyBrick className="h-5 w-5 mr-2 text-blue-500" />,
  },
];

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, closeMenu, user, logout }) => {
  const [activeTab, setActiveTab] = useState('menu');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    } else {
      const timer = setTimeout(() => setIsAnimating(false), 300); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isAnimating) return null;

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const visibleCategories = showMore ? CATEGORIES : CATEGORIES.slice(0, 4);

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden h-screen overflow-y-auto pb-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 neon-glow border-r border-gray-200 dark:border-gray-700 ${
        isOpen ? 'animate-slideInLeft' : 'animate-slideOutLeft'
      }`}
    >
      <div className="p-4 space-y-6">
        {/* Tabs Navigation with Close Button */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 mb-4">
          <button
            onClick={closeMenu}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 hover-scale"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex flex-1">
            <button
              onClick={() => handleTabChange('menu')}
              className={`flex-1 py-3 font-semibold text-center border-b-2 hover-scale ${
                activeTab === 'menu'
                  ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'text-gray-500 dark:text-gray-400 border-transparent'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => handleTabChange('categories')}
              className={`flex-1 py-3 font-semibold text-center border-b-2 hover-scale ${
                activeTab === 'categories'
                  ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'text-gray-500 dark:text-gray-400 border-transparent'
              }`}
            >
              Categories
            </button>
          </div>
        </div>

        {/* Search Bar (Sticky) */}
        <div className="sticky top-0 bg-gray-50/90 dark:bg-gray-800/90 z-10 pb-4 shadow-sm">
          <SearchBar />
        </div>

        {/* Menu Content */}
        {activeTab === 'menu' && (
          <div className="space-y-2">
            {[
              { href: '/', label: 'Home', icon: <Home className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" /> },
              { href: '/profile', label: 'My Profile', icon: <User className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" /> },
              { href: '/orders', label: 'My Orders', icon: <ShoppingBag className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" /> },
              { href: '/wishlist', label: 'Wishlist', icon: <Heart className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" /> },
              {
                href: '/payment-methods',
                label: 'Payment Methods',
                icon: <CreditCard className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" />,
              },
              { href: '/settings', label: 'Settings', icon: <Settings className="h-5 w-5 mr-3 text-gray-500 dark:text-gray-400" /> },
            ].map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 hover-scale animate-fadeIn shadow-sm"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.icon}
                <span className="text-base font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        )}

        {/* Categories Content */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-2 gap-3">
            {visibleCategories.map((category, index) => (
              <a
                key={category.slug}
                href={`/category/${category.slug}`}
                className="relative p-4 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 hover-scale animate-fadeIn shadow-sm"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-24 object-cover rounded-md mb-2"
                  loading="lazy"
                />
                <div className="flex items-center justify-center">
                  {category.icon}
                  <span className="font-medium text-gray-800 dark:text-gray-200 text-sm">
                    {category.name === 'ecom' ? 'Electronics' : category.name.charAt(0).toUpperCase() + category.name.slice(1)}
                  </span>
                </div>
              </a>
            ))}
            {CATEGORIES.length > 4 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="col-span-2 py-2 text-center text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors duration-200 hover-scale shadow-sm"
              >
                {showMore ? 'Show Less' : 'Show More'}
              </button>
            )}
          </div>
        )}

        {/* Auth Buttons */}
        <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col space-y-3">
          {user.isLoggedIn ? (
            <button
              onClick={() => {
                logout();
                closeMenu();
              }}
              className="w-full py-3 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg hover-scale"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          ) : (
            <a
              href="/login"
              className="w-full py-3 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg hover-scale"
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </a>
          )}
          <a
            href={user.isSeller ? '/dashboard' : '/seller/register'}
            className="w-full py-3 text-center border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg hover-scale"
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
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;