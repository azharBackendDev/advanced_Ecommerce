"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { MOCK_PRODUCTS, CATEGORY_STRUCTURE } from "@/data"; // @Shared data file se import

// Top-level categories with images
const CATEGORIES = [
  { name: "electronics", displayName: "Electronics", image: "/categoryImg/electronics.png" },
  { name: "clothing", displayName: "Clothing", image: "/categoryImg/clothing.png" },
  // Add other top-level categories as needed
];

// Top searches
const TOP_SEARCHES = [
  "Smartphones",
  "Laptops",
  "Headphones",
  "Fashion",
  "Kitchen Appliances",
  "Gaming Consoles",
  "Books",
  "Fitness Gear",
];

// Function to search categories recursively
function searchCategories(structure: any, query: string, path: string[] = []): { name: string; path: string[] }[] {
  let results: { name: string; path: string[] }[] = [];
  for (const [key, value] of Object.entries(structure)) {
    const currentPath = [...path, key];
    if (value.displayName.toLowerCase().includes(query.toLowerCase())) {
      results.push({ name: value.displayName, path: currentPath });
    }
    if (value.subcategories) {
      results = results.concat(searchCategories(value.subcategories, query, currentPath));
    }
  }
  return results;
}

// Function to get image for a category based on its top-level path
function getCategoryImage(path: string[]): string {
  const topLevel = path[0];
  const category = CATEGORIES.find((cat) => cat.name === topLevel);
  return category ? category.image : "/default-category.png";
}

const FullScreenSearch = ({ closeSearch }: { closeSearch: () => void }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Disable body scrolling when search is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Compute matching products and categories based on query
  const matchingProducts = query
    ? MOCK_PRODUCTS.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.categories.some((cat) => cat.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5) // Limit to 5 product suggestions
    : [];

  const matchingCategories = query
    ? searchCategories(CATEGORY_STRUCTURE, query).slice(0, 3) // Limit to 3 category suggestions
    : [];

  const handleSearch = (searchTerm: string) => {
    setTimeout(() => {
      router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
      closeSearch();
    }, 100);
  };

  const handleTopSearchClick = (searchTerm: string) => {
    setQuery(searchTerm);
    handleSearch(searchTerm);
  };

  const handleCategoryClick = (categoryPath: string[]) => {
    router.push(`/${categoryPath.join("/")}`);
    closeSearch();
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col h-screen w-screen overflow-hidden">
      {/* Search Bar */}
      <div className="w-[92%] sm:w-[92%] lg:w-[80%] mx-auto mt-4 sm:mt-6 lg:mt-8 p-2 sm:p-3 lg:p-4">
        <div className="flex items-center bg-white rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
          <Search className="h-5 sm:h-6 w-5 sm:w-6 text-gray-500 mr-2 sm:mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-transparent outline-none text-gray-800 text-sm sm:text-lg placeholder-gray-400"
            autoFocus
          />
          <button onClick={closeSearch} className="ml-2 sm:ml-3">
            <X className="h-5 sm:h-6 w-5 sm:w-6 text-gray-500 hover:text-gray-700 transition-colors duration-200" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-6">
        {/* Top Searches Section */}
        {!query && (
          <div className="mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Top Searches</h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {TOP_SEARCHES.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleTopSearchClick(search)}
                  className="px-3 sm:px-4 py-1 sm:py-2 bg-white rounded-full text-gray-700 text-xs sm:text-sm shadow-sm hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Suggestions Section */}
        {query && (
          <div>
            {/* Product Suggestions */}
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Products</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {matchingProducts.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleSearch(product.name)}
                  className="flex items-center p-2 sm:p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 sm:w-12 h-10 sm:h-12 object-cover rounded-md mr-2 sm:mr-3"
                  />
                  <span className="text-gray-800 text-xs sm:text-sm">{product.name}</span>
                </button>
              ))}
            </div>

            {/* Category Suggestions */}
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 mt-6">Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {matchingCategories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => handleCategoryClick(category.path)}
                  className="relative w-full h-24 sm:h-32 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <img
                    src={getCategoryImage(category.path)}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
                    <span className="text-white text-xs sm:text-sm font-medium">{category.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Top Categories Section */}
        {!query && (
          <div className="mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Top Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {CATEGORIES.map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleCategoryClick([category.name])}
                  className="relative w-full h-24 sm:h-32 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <img
                    src={category.image}
                    alt={category.displayName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
                    <span className="text-white text-xs sm:text-sm font-medium">{category.displayName}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FullScreenSearch;