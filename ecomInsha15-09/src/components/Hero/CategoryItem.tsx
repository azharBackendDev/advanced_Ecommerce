import React from 'react';

interface CategoryItemProps {
  id: number;
  name: string;
  image: string;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ id, name, image }) => {
  return (
    <div
      className="flex flex-col items-center min-w-[88px] md:min-w-[110px] cursor-pointer hover:scale-105 transition-transform duration-200 snap-start"
      role="button"
      aria-label={`View ${name}`}
      tabIndex={0}
    >
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center mb-2 overflow-hidden border border-gray-100 shadow-sm">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain p-1"
          loading="lazy"
          draggable={false}
        />
      </div>
      <span className="text-xs md:text-sm text-center line-clamp-2 text-gray-800 font-medium">
        {name}
      </span>
    </div>
  );
};

export default React.memo(CategoryItem);