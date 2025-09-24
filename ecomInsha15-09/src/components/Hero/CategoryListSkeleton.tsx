"use client";

import React from 'react';

const CategoryItemSkeleton = () => {
  return (
    <div className="flex flex-col items-center min-w-[88px] md:min-w-[110px] snap-start">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-200 flex items-center justify-center mb-2 border border-gray-100 shadow-sm animate-pulse" />
      <div className="h-4 w-16 md:w-20 bg-gray-200 rounded-md animate-pulse" />
    </div>
  );
};

const ScrollRowSkeleton = ({ itemCount, itemWidth = 110 }) => {
  return (
    <div className="relative">
      <div
        className="flex gap-4 overflow-x-auto select-none scrollbar-hide pb-2"
        style={{ 
          scrollBehavior: 'auto', 
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {Array.from({ length: itemCount }).map((_, index) => (
          <CategoryItemSkeleton key={index} />
        ))}
        <div className="min-w-[20px] flex-shrink-0" aria-hidden="true" />
      </div>
 
      {/* Navigation Buttons */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full shadow-md flex items-center justify-center animate-pulse">
        <div className="w-5 h-5 bg-gray-300 rounded-sm" />
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full shadow-md flex items-center justify-center animate-pulse">
        <div className="w-5 h-5 bg-gray-300 rounded-sm" />
      </div>

      {/* Gradient Indicators */}
      <div className="absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-gray-100 via-gray-100/80 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-gray-100 via-gray-100/80 to-transparent pointer-events-none" />
    </div>
  );
};

const CategoryListSkeleton = () => {
  const halfCount = 6; // Based on splitting 12 categories into two rows for mobile

  return (
    <div className="w-full px-4 pt-7 py-2 bg-white">
      <div className="animate-pulse">
        {/* Mobile View - Two rows */}
        <div className="md:hidden space-y-6">
          <ScrollRowSkeleton itemCount={halfCount} itemWidth={88} />
          <ScrollRowSkeleton itemCount={halfCount} itemWidth={88} />
        </div>

        {/* Desktop View - Single row */}
        <div className="hidden md:block">
          <ScrollRowSkeleton itemCount={12} itemWidth={110} />
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default CategoryListSkeleton;