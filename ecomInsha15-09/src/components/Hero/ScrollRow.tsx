import React from 'react';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';
import CategoryItem from './CategoryItem';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  image: string;
}

interface ScrollRowProps {
  categories: Category[];
  itemWidth?: number;
  onCategoryClick?: (categoryName: string) => void; // ✅ add this
}

const ScrollRow: React.FC<ScrollRowProps> = ({ categories, itemWidth = 110, onCategoryClick }) => {
  const { scrollRef, handlers, scrollLeft, scrollRight } = useHorizontalScroll<HTMLDivElement>({
    momentum: true,
    momentumMultiplier: 0.95,
    snapToItems: false,
    itemWidth,
  });

  return (
    <div className="relative group">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto select-none scrollbar-hide pb-2"
        style={{ 
          scrollBehavior: 'auto', 
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
        {...handlers}
      >
        {categories.map((category) => (
          <div
            key={`${category.id}-${category.name}`}
            onClick={() => onCategoryClick && onCategoryClick(category.name)} // ✅ handle click
          >
            <CategoryItem 
              id={category.id} 
              name={category.name} 
              image={category.image} 
            />
          </div>
        ))}
        <div className="min-w-[20px] flex-shrink-0" aria-hidden="true" />
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>
      
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
        aria-label="Scroll right"
      >
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </button>

      {/* Gradient Indicators */}
      <div className="absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none" />
    </div>
  );
};

export default ScrollRow;
