"use client";

import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { Search, X, ArrowUp, ArrowDown } from 'lucide-react';

const DEFAULT_SUGGESTIONS = [
  'iPhone 13 Pro',
  'Samsung Galaxy S21',
  'MacBook Pro M1',
  'AirPods Pro',
  'iPad Air',
  'Gaming Laptop',
  'Wireless Headphones',
];
const RECENT_SEARCHES = ['Best Laptops 2023', 'Wireless Earbuds', 'Smart Watches', 'Gaming Monitors'];
const MAX_SUGGESTIONS = 8;

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      const filtered = DEFAULT_SUGGESTIONS.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.slice(0, MAX_SUGGESTIONS));
    } else if (isFocused) {
      setSuggestions(RECENT_SEARCHES);
    } else {
      setSuggestions([]);
    }
    setSelectedIndex(-1);
  }, [query, isFocused]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      setQuery(suggestions[selectedIndex]);
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
  };

  return (
    <div ref={searchRef} className="relative w-full overflow-visible">
      <div className="relative flex items-center">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isFocused && suggestions.length > 0 && (
        <div className="absolute top-full left-0 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-20 modern-suggestions">
          <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(suggestion);
                  setIsFocused(false);
                }}
                className={`w-full px-4 py-2 text-left transition-colors duration-200 flex items-center justify-between group ${
                  index === selectedIndex ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Search className={`h-4 w-4 mr-2 ${index === selectedIndex ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span>{suggestion}</span>
                </div>
                {index === selectedIndex && (
                  <div className="flex items-center text-sm text-gray-400">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    <ArrowDown className="h-3 w-3" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {isFocused && suggestions.length === 0 && query && (
        <div className="absolute top-full left-0 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 p-4 text-gray-500 z-20 modern-suggestions">
          No results found
        </div>
      )}
    </div>
  );
};

export default SearchBar;