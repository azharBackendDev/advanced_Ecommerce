"use client";
import { ChevronDown, ChevronUp, Search, ShoppingCart, Menu, Heart, User, Bell } from "lucide-react";
import { useState } from "react";

export default function ModernEcommerceMarketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mainImage, setMainImage] = useState({
    src: "https://i.pinimg.com/736x/ea/8e/91/ea8e915e8492bcf0cd208e609a7d9291.jpg",
    alt: "Pink cosmetic boxes in different sizes",
    popularity: "4.5",
    description: "Elegant Pink Cosmetic Boxes",
    price: "$29.99"
  });

  const childImages = [
    {
      src: "https://i.pinimg.com/736x/13/d6/7c/13d67c04fbc9b605cfaa8b126be43cec.jpg",
      alt: "Blue cosmetic box",
      popularity: "4.2",
      description: "Sleek Blue Cosmetic Box",
      price: "$19.99"
    },
    {
      src: "https://i.pinimg.com/736x/c1/2f/40/c12f40b331e8b206cc79d9b04a1f45fe.jpg",
      alt: "Black cosmetic box",
      popularity: "4.3",
      description: "Premium Black Cosmetic Box",
      price: "$24.99"
    },
    {
      src: "https://i.pinimg.com/736x/02/d1/5b/02d15b55f8196ed85b7137cf96b4a376.jpg",
      alt: "Teal cosmetic box",
      popularity: "4.4",
      description: "Vibrant Teal Cosmetic Box",
      price: "$22.99"
    }
  ];

  const handleImageClick = (image : any) => {
    setMainImage(image);
  };

  return (
    <div className="bg-white min-h-screen font-sans">
     
      {/* Main Content */}
      <div className="max-w-7xl mx-auto mt-20 p-4 sm:p-0 ">
        {/* Three-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Left Column: Top ranking */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <span className="bg-blue-100 text-blue-600 rounded-full p-2 mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </span>
                  Top Ranking
                </h2>
                <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center transition-colors duration-200">
                  View more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Most Popular</h3>
                <p className="text-sm text-gray-500">Premium Paper Boxes for Cosmetics</p>
              </div>

              <div className="relative mb-6 overflow-hidden rounded-xl group">
                <img
                  src={mainImage.src}
                  alt={mainImage.alt}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 py-1.5 px-4 rounded-full text-sm font-medium shadow-md flex items-center">
                  <span className="text-indigo-600">Popularity: {mainImage.popularity}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-5 w-full">
                    <p className="text-white text-lg font-semibold">{mainImage.description}</p>
                    <p className="text-white text-xl font-bold">{mainImage.price}</p>
                    <button className="mt-3 bg-indigo-600 text-white font-medium rounded-full px-5 py-2.5 w-full hover:bg-indigo-700 transition-colors duration-200 shadow-md">
                      Quick View
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {childImages.map((image, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-lg group relative cursor-pointer transition-transform duration-200 hover:scale-105"
                    onClick={() => handleImageClick(image)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className={`w-full h-24 object-cover transition-transform duration-300 group-hover:scale-110 ${mainImage.src === image.src ? 'border-2 border-indigo-600 rounded-lg' : ''}`}
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-2 left-2 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {image.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: New arrivals */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <span className="bg-green-100 text-green-600 rounded-full p-2 mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </span>
                  New Arrivals
                </h2>
                <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center transition-colors duration-200">
                  View more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>

              <div className="mb-5">
                <div className="flex items-center mb-4">
                  <span className="bg-green-100 text-green-600 text-xs font-bold rounded-full px-3 py-1.5 mr-2 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    NEW
                  </span>
                  <p className="text-base font-medium text-gray-900">
                    114,000+ products added today
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="overflow-hidden rounded-lg group relative">
                    <img
                      src="https://i.pinimg.com/736x/03/8d/b6/038db6c9e66e0c962781200a20f374fd.jpg"
                      alt="Portable fan"
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
                      <div className="p-2 text-white text-sm font-medium">Portable Fan</div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg group relative">
                    <img
                      src="https://i.pinimg.com/736x/63/68/d1/6368d1e635a928394860c918bbc2b5f3.jpg"
                      alt="Gaming chair"
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-0.5 text-xs font-bold rounded-full">
                      DISCOUNT
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
                      <div className="p-2 text-white text-sm font-medium">Gaming Chair</div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg group relative">
                    <img
                      src="https://i.pinimg.com/736x/86/0b/e3/860be3539766f7462253d9590978e973.jpg"
                      alt="Drone"
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
                      <div className="p-2 text-white text-sm font-medium">Mini Drone</div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg group relative">
                    <img
                      src="https://i.pinimg.com/736x/aa/9a/b2/aa9ab2e401a5008b601a7e0f71e1bc4d.jpg"
                      alt="Lighters"
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
                      <div className="p-2 text-white text-sm font-medium">Lighters</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
                  <img
                    src="https://i.pinimg.com/736x/41/6c/bb/416cbb4750ff45413e73f4b66f47a805.jpg"
                    alt="USB lighters"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <div className="flex items-center">
                      <h3 className="text-base font-bold text-gray-900">New this week</h3>
                      <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">Trending</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Products from Verified Suppliers only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Top deals */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <span className="bg-yellow-100 text-yellow-600 rounded-full p-2 mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zm7-10a1 1 0 01.707.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L13.586 9H10a1 1 0 110-2h3.586l-2.293-2.293A1 1 0 0112 2z" clipRule="evenodd" />
                    </svg>
                  </span>
                  Top Deals
                </h2>
                <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center transition-colors duration-200">
                  View more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg flex items-center space-x-4 mb-5 hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
                <img
                  src="https://i.pinimg.com/736x/53/d0/10/53d0105c7767d946d5ac5af3c7da4956.jpg"
                  alt="Dashboard camera"
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center w-fit">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-14a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V4z" clipRule="evenodd" />
                    </svg>
                    LIMITED TIME
                  </span>
                  <p className="text-lg font-medium text-gray-900 mt-1">180-day lowest price</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                  Deals on best sellers
                  <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">Hot</span>
                </h3>
              </div>

              <div className="relative overflow-hidden rounded-lg group">
                <img
                  src="https://i.pinimg.com/736x/4c/15/07/4c15078da81d77be9784f2da1ea48192.jpg"
                  alt="Electric scooter"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-white py-1 px-3 rounded-full text-sm font-medium shadow-sm flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-red-500 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v7h-2l-1 2H8l-1-2H5V5z" clipRule="evenodd" />
                  </svg>
                  20% off
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="text-white font-medium text-lg">Electric Scooter Pro</h4>
                    <div className="flex items-center mt-1">
                      <span className="line-through text-gray-300 text-sm">$699</span>
                      <span className="text-white font-bold ml-2">$559</span>
                    </div>
                    <button className="mt-3 bg-blue-600 text-white font-medium rounded-full px-4 py-2 w-full hover:bg-blue-700 transition-colors duration-200">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 640px) {
          .grid-cols-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .h-72 {
            height: 16rem;
          }
          .h-24 {
            height: 6rem;
          }
          .text-2xl {
            font-size: 1.25rem;
          }
          .text-xl {
            font-size: 1.125rem;
          }
        }
        @media (max-width: 320px) {
          .h-72 {
            height: 12rem;
          }
          .h-24 {
            height: 4rem;
          }
          .text-3xl {
            font-size: 1.5rem;
          }
          .text-2xl {
            font-size: 1.125rem;
          }
        }
      `}</style>
    </div>
  );
}