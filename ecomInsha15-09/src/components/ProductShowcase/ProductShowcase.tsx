"use client";
import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

// Interfaces for TypeScript
interface Product {
  badge: string;
  image: string;
  name: string;
  price: number;
  originalPrice: number;
}

interface Category {
  title: string;
  description: string;
  image: string;
}

interface Gear {
  title: string;
  description: string;
  image: string;
}

// Product Card Component
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 365,
    hours: 23,
    minutes: 7,
    seconds: 49,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          clearInterval(timer);
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {product.badge}
        </span>
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="currentColor" className="text-yellow-400" />
          ))}
        </div>
      </div>
      <div className="relative flex justify-center h-48 mb-4 overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            e.currentTarget.src = 'https://via.placeholder.com/200x150?text=Image+Not+Found';
          }}
        />
      </div>
      <h3 className="text-sm font-medium text-gray-800">{product.name}</h3>
      <div className="flex items-center mt-2">
        <p className="text-red-500 font-bold">${product.price.toFixed(2)}</p>
        <p className="text-gray-400 line-through text-sm ml-2">${product.originalPrice.toFixed(2)}</p>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        {(['days', 'hours', 'minutes', 'seconds'] as const).map((unit, i) => (
          <div key={i} className="bg-gray-100 rounded-lg py-3">
            <p className="font-bold text-lg">{timeLeft[unit]}</p>
            <p className="text-xs text-gray-500 uppercase">{unit.slice(0, -1)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Category Card Component
const CategoryCard: React.FC<{ category: Category }> = ({ category }) => (
  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100 hover:scale-105 transition-transform duration-300">
    <div className="flex flex-col md:flex-row items-center p-6">
      <div className="flex-1">
        <h3 className="font-bold text-xl text-gray-800 mb-2">{category.title}</h3>
        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
        <button className="bg-gradient-to-r from-orange-400 to-yellow-500 text-white text-sm font-bold px-6 py-3 rounded-full hover:from-orange-500 hover:to-yellow-600 transition-colors duration-200 shadow-md">
          SHOP NOW
        </button>
      </div>
      <div className="flex-1 mt-4 md:mt-0 md:ml-4">
        <div className="relative w-full h-48 shadow-md overflow-hidden rounded-lg">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              e.currentTarget.src = 'https://via.placeholder.com/150x120?text=Image+Not+Found';
            }}
          />
        </div>
      </div>
    </div>
  </div>
);

// Promo Card Component
const PromoCard: React.FC = () => (
  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-black text-white text-center hover:scale-105 transition-transform duration-300">
    <div className="p-6">
      <h3 className="font-bold text-xl mb-4">HELLO, BLACK FRIDAY...</h3>
      <div className="flex justify-center space-x-4 mb-4">
        {[15, 20, 25].map((discount, i) => (
          <div key={i} className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full h-16 w-16 flex flex-col items-center justify-center">
            <span className="font-bold text-lg">{discount}%</span>
            <span className="text-xs">OFF</span>
          </div>
        ))}
      </div>
      <p className="uppercase text-sm mb-4">Your purchase today only!</p>
      <button className="border border-white text-white text-sm font-bold px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-200">
        RETAIL THIS OFFER NOW!
      </button>
    </div>
  </div>
);

// Gear Card Component
const GearCard: React.FC<{ gear: Gear }> = ({ gear }) => (
  <div className="bg-gray-100 rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center hover:shadow-lg transition-shadow duration-300">
    <div className="flex-1">
      <h3 className="font-bold text-lg text-gray-800 mb-2">{gear.title}</h3>
      <p className="text-sm text-gray-600 mb-4">{gear.description}</p>
      <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold px-4 py-2 rounded-full hover:from-yellow-500 hover:to-orange-600 transition-colors duration-200">
        SHOP
      </button>
    </div>
    <div className="flex-1 flex justify-end">
      <img
        src={gear.image}
        alt={gear.title}
        className="h-32 w-full object-cover rounded-lg"
        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
          e.currentTarget.src = 'https://via.placeholder.com/150x120?text=Image+Not+Found';
        }}
      />
    </div>
  </div>
);

// Carousel Component
const Carousel: React.FC<{ products: Product[] }> = ({ products }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === Math.floor(products.length / 2) - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [products.length]);


  return (
    <div className="relative mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.slice(currentSlide * 2, currentSlide * 2 + 2).map((product, i) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>
    
     
      <div className="flex justify-center mt-4">
        {Array.from({ length: Math.ceil(products.length / 2) }).map((_, index) => (
          <button
            key={index}
            className={`h-3 w-3 mx-1 rounded-full ${currentSlide === index ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gray-300'}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

// Main EcommercePage Component
export default function EcommercePage() {
  const products: Product[] = [
    {
      badge: 'HOT',
      image: 'https://i.pinimg.com/736x/b9/f5/18/b9f51805ca8b380a677e72052c97908d.jpg',
      name: 'Sony PlayStation 4 Controller White',
      price: 269.00,
      originalPrice: 399.00,
    },
    {
      badge: 'NEW',
      image: 'https://i.pinimg.com/736x/6d/72/8f/6d728fb9f6dc02ef1d3d49c205ce51f7.jpg',
      name: 'Apple Watch Navy Gold Aluminum',
      price: 269.00,
      originalPrice: 399.00,
    },
    {
      badge: 'TRENDING',
      image: 'https://i.pinimg.com/736x/18/82/2a/18822ab3f3a1f11e3e118ac52992d617.jpg',
      name: 'Wireless Headphones Pro',
      price: 199.00,
      originalPrice: 299.00,
    },
    {
      badge: 'SALE',
      image: 'https://i.pinimg.com/736x/a5/96/94/a59694717c503294605fded1c87c682f.jpg',
      name: 'Smart Speaker Mini',
      price: 89.00,
      originalPrice: 129.00,
    },
  ];

  const categories: Category[] = [
    {
      title: 'Professional Camera Zoom',
      description: 'Advanced video recording',
      image: '/sale/mdlphn.png',
    },
    {
      title: 'Apple MacBook Air',
      description: 'New MacBook Air 13.3"',
      image: '/sale/mcbk2.png',
    },
  ];

  const gear: Gear = {
    title: 'Gear 360°',
    description: 'Convenient security for home',
    image: 'https://i.pinimg.com/736x/aa/82/12/aa821286d6c72722ac19af771b7f8402.jpg',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Explore Top Deals</h1>
        <h2 className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">
          Limited Time Offers
        </h2>
      </div>
      <Carousel products={products} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <CategoryCard category={categories[0]} />
        <PromoCard />
        <CategoryCard category={categories[1]} />
      </div>
      <GearCard gear={gear} />
    </div>
  );
}