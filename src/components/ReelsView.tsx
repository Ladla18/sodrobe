'use client';

import { Reel } from '@/types/reel';
import ReelCard from './ReelCard';
import { useEffect, useRef, useState } from 'react';

interface ReelsViewProps {
  reels: Reel[];
}

export default function ReelsView({ reels }: ReelsViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Use Intersection Observer to detect which reel is in view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observerOptions = {
      root: container,
      threshold: 0.6, // 60% visible to be considered "active"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.getAttribute('data-index'));
          setCurrentIndex(index);
        }
      });
    }, observerOptions);

    const reelElements = container.querySelectorAll('[data-index]');
    reelElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [reels]);

  // Keyboard navigation with smooth native scrolling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentIndex < reels.length - 1) {
        e.preventDefault();
        scrollToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        scrollToIndex(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, reels.length]);

  const scrollToIndex = (index: number) => {
    const container = containerRef.current;
    if (!container) return;

    const target = container.querySelector(`[data-index="${index}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Native scroll container with snap points */}
      <div
        ref={containerRef}
        className="reels-scroll-container h-full w-full overflow-y-scroll"
        style={{
          scrollSnapType: 'y mandatory',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain',
        }}
      >
        {reels.map((reel, index) => (
          <div
            key={reel.id}
            data-index={index}
            className="reel-snap-item h-screen w-full"
            style={{
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
            }}
          >
            {/* Mobile: Full screen | Desktop: Centered with padding */}
            <div className="h-full w-full max-w-5xl mx-auto px-0 py-0 md:px-6 md:py-16">
              <div className="h-full w-full flex items-center justify-center">
                <div className="relative h-full w-full overflow-hidden rounded-none border-0 bg-black shadow-none md:max-w-md md:rounded-[32px] md:border md:border-white/10 md:shadow-2xl lg:max-w-lg">
                  <ReelCard reel={reel} isActive={index === currentIndex} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Hints (Desktop only) */}
      <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div className="flex items-center gap-4 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-white/10 rounded text-xs">↑</kbd>
            <kbd className="px-2 py-1 bg-white/10 rounded text-xs">↓</kbd>
            <span>Navigate</span>
          </div>
          <span className="text-white/40">|</span>
          <span>Scroll or swipe</span>
        </div>
      </div>
    </div>
  );
}
