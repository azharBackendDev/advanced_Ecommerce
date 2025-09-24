"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MainContentSkeleton from './MainContentSkeleton';

// Main Content Component
const MainContent: React.FC = () => {
  const slides = [
    {
      img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200',
      title: 'Summer Sale - Up to 50% Off',
      subtitle: 'Discover the Best Deals Today!',
    },
    {
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      title: 'New Arrivals - Explore Now',
      subtitle: 'Fresh Styles Just for You!',
    },
    {
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
      title: 'Winter Collection - Stay Warm',
      subtitle: 'Cozy Up with Our Latest Collection!',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll effect
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [slides.length, isPaused]);

  // Animation variants for the slide (with zoom effect)
  const slideVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.5 } },
    exit: { opacity: 0, scale: 1.1, transition: { duration: 1.5 } },
  };

  // Animation variants for text and button
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.3 } },
  };

  // Navigation functions
  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const loading = false;
  if (loading){
     return <MainContentSkeleton />
  }


  return (
    <div
      className="w-full h-[61vh] relative overflow-hidden mb-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          className="absolute inset-0 w-full h-full"
          variants={slideVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <img
            src={slides[currentSlide].img}
            alt={`Slide ${currentSlide + 1}`}
            className="w-full h-full object-cover"
          />
          {/* Lighter Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-center justify-start px-8 md:px-16">
            <div className="max-w-lg">
              <motion.h2
                className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight"
                variants={textVariants}
                initial="hidden"
                animate="visible"
              >
                {slides[currentSlide].title}
              </motion.h2>
              <motion.p
                className="text-lg md:text-xl text-white/90 mb-6"
                variants={subtitleVariants}
                initial="hidden"
                animate="visible"
              >
                {slides[currentSlide].subtitle}
              </motion.p>
              <motion.button
                className="bg-purple-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-colors shadow-lg"
                variants={textVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/40 transition-all"
      >
        <ChevronLeft className="w-8 h-8 text-white" />
      </button>
      <button
        onClick={goToNextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/40 transition-all"
      >
        <ChevronRight className="w-8 h-8 text-white" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? 'bg-purple-600' : 'bg-white/40'
            } hover:bg-purple-400 transition-all duration-300`}
          />
        ))}
      </div>
    </div>
  );
};

export default MainContent;