"use client";

import React from 'react';

const MainContentSkeleton = () => {
  return (
    <div className="w-full h-[61vh] relative overflow-hidden mb-10">
      <div className="absolute inset-0 w-full h-full animate-pulse">
        {/* Image Placeholder */}
        <div className="w-full h-full bg-gray-200" />

        {/* Gradient Overlay with Text/Button Placeholders */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-300/20 to-transparent flex items-center justify-start px-8 md:px-16">
          <div className="max-w-lg space-y-4">
            {/* Title Placeholder */}
            <div className="h-16 w-80 md:w-96 bg-gray-300 rounded-md" />
            {/* Subtitle Placeholder */}
            <div className="h-6 w-64 md:w-72 bg-gray-300 rounded-md" />
            {/* Button Placeholder */}
            <div className="h-12 w-40 bg-gray-300 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center animate-pulse">
        <div className="w-8 h-8 bg-gray-300 rounded-sm" />
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center animate-pulse">
        <div className="w-8 h-8 bg-gray-300 rounded-sm" />
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="w-3 h-3 rounded-full bg-gray-200 animate-pulse"
          />
        ))}
      </div>
    </div>
  );
};

export default MainContentSkeleton;