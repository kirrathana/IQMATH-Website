"use client";

import { useState, useEffect, useRef } from 'react';

const images = [
  "/images/slide1.jpeg",
  "/images/slide2.jpeg", 
  "/images/slide3.jpeg",
  "/images/slide4.jpeg",
  "/images/slide5.jpeg",
  "/images/slide6.jpeg",
  "/images/slide7.jpeg",
  "/images/slide8.jpeg",
  "/images/slide9.jpeg",
  "/images/slide10.jpeg",
  "/images/slide11.jpeg",
  "/images/slide12.jpeg",
  "/images/slide13.jpeg",
  "/images/slide14.jpeg"
];

export default function PremiumCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5; // pixels per frame for ultra-smooth motion
    const targetFPS = 60; // 60 FPS for buttery smoothness

    const animate = () => {
      if (!isPaused) {
        // Continuous infinite scroll from right to left
        scrollPosition += scrollSpeed;
        
        // Use translate3d for hardware acceleration
        container.style.transform = `translate3d(${-scrollPosition}px, 0, 0)`;
        
        // Reset position for seamless loop (when we've scrolled one full cycle)
        if (scrollPosition >= container.scrollWidth / 2) {
          scrollPosition = 0;
        }
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  // Duplicate images for seamless infinite loop
  const duplicatedImages = [...images, ...images];

  return (
    <div className="relative w-full h-full group overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 dark:from-gray-900/20 dark:to-gray-800/20 light:from-gray-100/20 light:to-gray-200/20">
      
      {/* Left fade gradient */}
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-black/40 via-black/20 to-transparent z-10 pointer-events-none rounded-l-2xl"></div>
      
      {/* Right fade gradient */}
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black/40 via-black/20 to-transparent z-10 pointer-events-none rounded-r-2xl"></div>

      {/* Main scroll container */}
      <div 
        ref={scrollContainerRef}
        className="flex items-center h-full will-change-transform"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{
          // Hardware acceleration setup
          transform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          perspective: '1000px'
        }}
      >
        {duplicatedImages.map((image, index) => {
          const originalIndex = index % images.length;
          const isHovered = hoveredIndex === originalIndex;
          
          return (
            <div
              key={`${image}-${index}`}
              className="relative flex-shrink-0 px-2 h-full"
              onMouseEnter={() => setHoveredIndex(originalIndex)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className="relative h-full w-64 md:w-80 lg:w-96 overflow-hidden rounded-xl transition-all duration-500 ease-out"
                style={{
                  // Parallax depth effect
                  transform: isHovered 
                    ? 'translate3d(0, -8px, 50px) scale(1.05)' 
                    : 'translate3d(0, 0, 0) scale(1)',
                  transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  // Hardware acceleration
                  willChange: 'transform',
                  backfaceVisibility: 'hidden'
                }}
              >
                {/* Image with glassmorphism overlay */}
                <div className="relative w-full h-full">
                  <img
                    src={image}
                    alt={`Slide ${originalIndex + 1}`}
                    className="w-full h-full object-cover transition-all duration-700"
                    style={{
                      filter: isHovered ? 'brightness(1.1) contrast(1.1)' : 'brightness(1) contrast(1)',
                      transition: 'filter 0.4s ease-out'
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23374151' rx='12'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-family='system-ui' font-size='18' font-weight='500'%3E${originalIndex + 1}%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                  
                  {/* Glassmorphism overlay on hover */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm rounded-xl opacity-0 transition-opacity duration-400"
                    style={{ opacity: isHovered ? 1 : 0 }}
                  />
                  
                  {/* Elevated shadow on hover */}
                  <div 
                    className="absolute inset-0 rounded-xl transition-all duration-400 pointer-events-none"
                    style={{
                      boxShadow: isHovered 
                        ? '0 25px 50px -12px rgba(0, 0, 0, 0.4)' 
                        : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      opacity: isHovered ? 1 : 0
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pause indicator */}
      <div 
        className={`absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
          isPaused ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {isPaused ? '⏸ Paused' : '▶ Scrolling'}
      </div>

      {/* Speed control hint */}
      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Hover to pause • Auto-scrolling
      </div>

      {/* ✨ OPTIONAL WOW ADD-ONS ✨ */}
      
      {/* Direction reversal hint */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Smooth infinite loop
      </div>

      {/* Blur-to-sharp entry effect */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent rounded-2xl pointer-events-none"
        style={{
          animation: 'blurToSharp 2s ease-out forwards'
        }}
      />
    </div>
  );
}

// Custom CSS for advanced animations
const style = `
  @keyframes blurToSharp {
    0% {
      filter: blur(8px);
      opacity: 0;
    }
    50% {
      filter: blur(2px);
      opacity: 0.8;
    }
    100% {
      filter: blur(0px);
      opacity: 0;
    }
  }

  .will-change-transform {
    will-change: transform;
  }

  /* Hardware acceleration optimization */
  .hardware-accelerated {
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
    perspective: 1000px;
  }

  /* Smooth scrolling optimization */
  .smooth-scroll {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

// Inject custom styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = style;
  document.head.appendChild(styleSheet);
}
