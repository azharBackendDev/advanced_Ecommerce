"use client";

const NavbarSkeleton = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 animate-pulse">
          {/* Left Section */}
          <div className="flex items-center space-x-3">
            {/* Mobile Menu Button */}
            <div className="md:hidden h-8 w-8 bg-gray-300 rounded-lg flex items-center justify-center">
              <div className="h-5 w-5 bg-gray-400" />
            </div>
            {/* Brand Name */}
            <div className="h-6 w-24 bg-gray-300 rounded-md" />
          </div>

          {/* Right Section: Mobile */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Search Button */}
            <div className="h-8 w-8 bg-gray-300 rounded-lg flex items-center justify-center">
              <div className="h-5 w-5 bg-gray-400" />
            </div>
            {/* Cart Button with Badge */}
            <div className="h-8 w-8 bg-gray-300 rounded-lg relative flex items-center justify-center">
              <div className="h-5 w-5 bg-gray-400" />
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-gray-400 rounded-full" />
            </div>
            {/* Profile/Login */}
            <div className="flex items-center space-x-1">
              <div className="h-5 w-5 bg-gray-300 rounded-full" />
              <div className="h-5 w-16 bg-gray-300 rounded-md" />
            </div>
          </div>

          {/* Right Section: Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Bar */}
            <div className="h-8 w-48 bg-gray-200 rounded-lg flex items-center px-3">
              <div className="h-4 w-4 bg-gray-300 mr-2" />
              <div className="h-4 w-32 bg-gray-300 rounded-md" />
            </div>
            {/* Products Link */}
            <div className="h-8 w-20 bg-gray-200 rounded-lg" />
            {/* Categories Link */}
            <div className="h-8 w-24 bg-gray-200 rounded-lg" />
            {/* Cart Icon with Badge */}
            <div className="h-8 w-8 bg-gray-300 rounded-lg relative flex items-center justify-center">
              <div className="h-5 w-5 bg-gray-400" />
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-gray-400 rounded-full" />
            </div>
            {/* Dashboard Button */}
            <div className="h-8 w-32 bg-gray-200 rounded-lg border border-gray-300 flex items-center justify-center space-x-2">
              <div className="h-4 w-4 bg-gray-300" />
              <div className="h-4 w-16 bg-gray-300 rounded-md" />
            </div>
            {/* User Profile with Dropdown */}
            <div className="flex items-center space-x-1">
              <div className="h-9 w-9 bg-gray-200 rounded-full" />
              <div className="h-4 w-4 bg-gray-300" />
            </div>
          </div>
        </div>
      </div>
      <hr className="w-full h-[2px] bg-gray-100 mt-3" />
    </nav>
  );
};

export default NavbarSkeleton;