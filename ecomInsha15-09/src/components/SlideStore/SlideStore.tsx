"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const watches = [
  {
    id: 1,
    description: "A black-dial Rolex with a stainless steel bracelet.",
    title: "ROLEX VINTAGE SUBMARINER REF 5508 S/S 38mm REFINISH...",
    price: "$5,200.00",
    image: "https://i.pinimg.com/736x/11/3e/87/113e8756948423f01ce1905f14198d57.jpg",
    alt: "A black-dial Rolex Vintage Submariner with a stainless steel bracelet."
  },
  {
    id: 2,
    description: "A vintage Omega Seamaster with a brown leather strap.",
    title: "Ultra Rare Vintage Omega Seamaster Caliber 321...",
    price: "$1,800.00",
    image: "https://i.pinimg.com/736x/81/57/e3/8157e3f8221d4b5d90412dab01feb428.jpg",
    alt: "A vintage Omega Seamaster Caliber 321 with a brown leather strap."
  },
  {
    id: 3,
    description: "A Rolex Datejust in steel and yellow gold with a two-tone bracelet.",
    title: "Rolex 36mm Datejust Turnograph Steel Yellow Gold...",
    price: "$4,999.00",
    image: "https://i.pinimg.com/736x/54/6d/c4/546dc46eb0510b4adb65bbcedd64dd21.jpg",
    alt: "A Rolex 36mm Datejust Turnograph in steel and yellow gold with a two-tone bracelet."
  },
  {
    id: 4,
    description: "A Rolex Oyster Perpetual with a two-tone bracelet, in a red velvet box.",
    title: "Rolex Oyster Perpetual 1971 Two-Tone Bracelet Recently Service...",
    price: "$2,950.00",
    image: "https://i.pinimg.com/736x/6d/77/f1/6d77f1ef7a8e26964e0fd22f055b660a.jpg",
    alt: "A Rolex Oyster Perpetual 1971 with a two-tone bracelet, displayed in a red velvet-lined box."
  },
  {
    id: 5,
    description: "A rare Panerai Luminor 1950 with a black dial and leather strap.",
    title: "*Rare* 2016 Panerai PAM00533 Luminor 1950 10 Days...",
    price: "$3,850.00",
    image: "https://i.pinimg.com/736x/6b/67/b9/6b67b9822351144fe0418c351ac66d9f.jpg",
    alt: "A 2016 Panerai PAM00533 Luminor 1950 10 Days with a black dial and leather strap, shown on a wrist."
  },
  {
    id: 6,
    description: "A classic Audemars Piguet Royal Oak with a stainless steel bracelet.",
    title: "Audemars Piguet Royal Oak 41mm Stainless Steel...",
    price: "$6,500.00",
    image: "https://i.pinimg.com/736x/e5/86/31/e58631378b8641a6d8120316d25655d1.jpg",
    alt: "A classic Audemars Piguet Royal Oak with a stainless steel bracelet."
  },
  {
    id: 7,
    description: "A luxurious Patek Philippe Nautilus with a blue dial.",
    title: "Patek Philippe Nautilus 40mm Blue Dial...",
    price: "$8,200.00",
    image: "https://i.pinimg.com/736x/e5/ac/11/e5ac11b42c2994f7421efb455a44e870.jpg",
    alt: "A luxurious Patek Philippe Nautilus with a blue dial."
  },
  {
    id: 8,
    description: "A vintage Cartier Tank with a leather strap and gold case.",
    title: "Vintage Cartier Tank Gold Case Leather Strap...",
    price: "$3,200.00",
    image: "https://i.pinimg.com/736x/8d/3a/d0/8d3ad0372dfbad81574a06107726a988.jpg",
    alt: "A vintage Cartier Tank with a leather strap and gold case."
  },
];

const WatchGallery: React.FC = () => {
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
  const [visibleWidth, setVisibleWidth] = useState(0);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Calculate visible width and handle resize
  useEffect(() => {
    const updateVisibleWidth = () => {
      if (scrollRef.current) {
        const width = scrollRef.current.clientWidth;
        setVisibleWidth(width);
        updateScrollPosition();
      }
    };

    const updateScrollPosition = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setIsAtStart(scrollLeft === 0);
        setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
      }
    };

    updateVisibleWidth();
    window.addEventListener('resize', updateVisibleWidth);
    const scrollContainer = scrollRef.current;
    scrollContainer?.addEventListener('scroll', updateScrollPosition);

    return () => {
      window.removeEventListener('resize', updateVisibleWidth);
      scrollContainer?.removeEventListener('scroll', updateScrollPosition);
    };
  }, []);

  // Toggle favorite
  const toggleFavorite = (id: number) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Scroll functions
  const scrollByCardLeft = () => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth;
      const newPosition = Math.max(0, scrollRef.current.scrollLeft - containerWidth);
      scrollRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth',
      });
    }
  };

  const scrollByCardRight = () => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth;
      const maxScroll = scrollRef.current.scrollWidth - containerWidth;
      const newPosition = Math.min(maxScroll, scrollRef.current.scrollLeft + containerWidth);
      scrollRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth',
      });
    }
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (scrollRef.current) {
      setIsDragging(true);
      setStartX(e.pageX - scrollRef.current.offsetLeft);
      setScrollLeft(scrollRef.current.scrollLeft);
      scrollRef.current.style.cursor = 'grabbing';
      scrollRef.current.style.userSelect = 'none';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    if (scrollRef.current) {
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = (x - startX) * 2;
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
      scrollRef.current.style.removeProperty('user-select');
    }
  };

  // Add mouse leave handler to prevent sticky drag state
  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      if (scrollRef.current) {
        scrollRef.current.style.cursor = 'grab';
        scrollRef.current.style.removeProperty('user-select');
      }
    }
  };

  return (
    <div className="py-8 px-4 bg-white mt-20">
      <h2
        className="text-4xl font-extrabold mb-8 text-gray-900 tracking-wide"
        style={{ fontFamily: 'Poppins, sans-serif' }}
      >
        Trending in Watches
      </h2>
      <div className="relative group">
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide select-none pb-2 snap-x snap-mandatory"
          style={{
            scrollBehavior: isDragging ? 'auto' : 'smooth',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            width: '100%',
            cursor: 'grab'
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          {watches.map(watch => (
            <Link key={watch.id} href={`/products/${watch.id}`}>
              <div
                key={watch.id}
                className="relative rounded-xl shadow-lg flex flex-col h-96 w-72 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 flex-shrink-0 snap-start"
                onClick={() => '/products/'}
                style={{ border: '1px solid rgba(255, 255, 255, 0.2)' }}
              >
                <div className="relative flex-grow">
                  <img
                    src={watch.image}
                    alt={watch.alt}
                    className="w-full h-60 object-cover rounded-t-xl"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)] rounded-t-xl"></div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(watch.id);
                    }}
                    className="absolute top-4 right-4"
                  >
                    <Heart
                      className={`w-6 h-6 ${favorites[watch.id] ? 'text-red-500 fill-red-500' : 'text-white'}`}
                    />
                  </button>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <p
                    className="text-xs text-gray-900 mb-1 font-medium"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {watch.description}
                  </p>
                  <p
                    className="text-sm text-gray-900 font-semibold truncate"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {watch.title}
                  </p>
                  <p
                    className="text-lg font-bold text-yellow-700 mt-auto"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {watch.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}


          <div className="min-w-[20px] flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={scrollByCardLeft}
          className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-gray-700/50 rounded-full hover:bg-gray-600/70 transition-all ${isAtStart ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`}
          disabled={isAtStart}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>
        <button
          onClick={scrollByCardRight}
          className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-3 bg-gray-700/50 rounded-full hover:bg-gray-600/70 transition-all ${isAtEnd ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`}
          disabled={isAtEnd}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>

        {/* Gradient Indicators */}
        <div className="absolute left-0 top-0 w-12 h-full bg-gradient-to-r from-white via-white/40 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 w-12 h-full bg-gradient-to-l from-white via-white/40 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

export default WatchGallery;