import { useState, useRef, useEffect, RefObject, MouseEvent, TouchEvent } from 'react';

interface ScrollState {
  isDragging: boolean;
  startX: number;
  scrollLeft: number;
  momentum: {
    velocity: number;
    timestamp: number;
  };
}

interface ScrollOptions {
  momentum?: boolean;
  momentumMultiplier?: number;
  snapToItems?: boolean;
  itemWidth?: number;
  visibleWidth?: number;
}

export function useHorizontalScroll<T extends HTMLElement>(options: ScrollOptions = {}) {
  const {
    momentum = true,
    momentumMultiplier = 0.95,
    snapToItems = false,
    itemWidth = 100,
    visibleWidth = 0,
  } = options;

  const scrollRef = useRef<T>(null);
  const [scrollState, setScrollState] = useState<ScrollState>({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    momentum: { velocity: 0, timestamp: 0 },
  });
  const animationRef = useRef<number | null>(null);
  const lastX = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const lastTimestamp = useRef<number>(Date.now());

  // Calculate cards per view based on visibleWidth and itemWidth
  const cardsPerView = visibleWidth > 0 ? Math.floor(visibleWidth / itemWidth) || 1 : 1;
  const scrollDistance = cardsPerView * itemWidth;

  const startDrag = (clientX: number) => {
    if (!scrollRef.current) return;

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    setScrollState({
      isDragging: true,
      startX: clientX,
      scrollLeft: scrollRef.current.scrollLeft,
      momentum: { velocity: 0, timestamp: Date.now() },
    });

    lastX.current = clientX;
    lastTimestamp.current = Date.now();
  };

  const onDrag = (clientX: number) => {
    if (!scrollState.isDragging || !scrollRef.current) return;

    const deltaX = clientX - lastX.current;
    const now = Date.now();
    const elapsed = now - lastTimestamp.current;

    if (elapsed > 0) {
      velocityRef.current = deltaX / elapsed;
    }

    const x = clientX;
    const walk = -(x - scrollState.startX) * 0.8; // Reversed direction
    scrollRef.current.scrollLeft = scrollState.scrollLeft + walk;

    lastX.current = clientX;
    lastTimestamp.current = now;
  };

  const endDrag = () => {
    if (!scrollState.isDragging) return;

    setScrollState(prev => ({
      ...prev,
      isDragging: false,
      momentum: {
        velocity: velocityRef.current,
        timestamp: Date.now(),
      },
    }));

    if (momentum && Math.abs(velocityRef.current) > 0.01) {
      applyMomentum();
    }
  };

  const applyMomentum = () => {
    if (!scrollRef.current) return;

    let velocity = -velocityRef.current * 20; // Reversed direction

    const animate = () => {
      if (Math.abs(velocity) < 0.01 || !scrollRef.current) {
        if (snapToItems) {
          // Snap to nearest item
          const currentScroll = scrollRef.current.scrollLeft;
          const nearestItem = Math.round(currentScroll / itemWidth) * itemWidth;
          scrollRef.current.scrollTo({
            left: nearestItem,
            behavior: 'smooth',
          });
        }
        return;
      }

      scrollRef.current.scrollLeft += velocity;
      velocity *= momentumMultiplier;

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();
  };

  const scrollTo = (position: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      left: position,
      behavior: 'smooth',
    });
  };

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    const newPosition = Math.max(0, scrollRef.current.scrollLeft - scrollDistance);
    scrollTo(newPosition);
  };

  const scrollRight = () => {
    if (!scrollRef.current) return;
    const newPosition = scrollRef.current.scrollLeft + scrollDistance;
    scrollTo(newPosition);
  };

  // Mouse event handlers
  const handleMouseDown = (e: MouseEvent<T>) => {
    startDrag(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent<T>) => {
    if (!scrollState.isDragging) return;
    e.preventDefault();
    onDrag(e.clientX);
  };

  const handleMouseUp = () => {
    endDrag();
  };

  const handleMouseLeave = () => {
    if (scrollState.isDragging) {
      endDrag();
    }
  };

  // Touch event handlers
  const handleTouchStart = (e: TouchEvent<T>) => {
    if (e.touches.length === 1) {
      startDrag(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent<T>) => {
    if (e.touches.length === 1) {
      onDrag(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    endDrag();
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return {
    scrollRef,
    isDragging: scrollState.isDragging,
    handlers: {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp,
      onMouseLeave: handleMouseLeave,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
    },
    scrollLeft,
    scrollRight,
  };
}