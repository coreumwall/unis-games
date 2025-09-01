import React, { useEffect, useState } from 'react';
import '../styles/background.css';

/**
 * Unis.games Background Wrapper Component
 * Implements the pixel art landscape background with parallax effects
 */

interface BackgroundWrapperProps {
  children: React.ReactNode;
  enableParallax?: boolean;
  timeOfDay?: 'day' | 'sunset' | 'night';
  className?: string;
}

export const BackgroundWrapper: React.FC<BackgroundWrapperProps> = ({
  children,
  enableParallax = true,
  timeOfDay = 'day',
  className = ''
}) => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Handle parallax scrolling
    const handleScroll = () => {
      if (enableParallax) {
        setScrollY(window.scrollY);
      }
    };

    // Load background image
    const img = new Image();
    img.src = '/assets/background/pixel-landscape.png';
    img.onload = () => {
      setIsLoading(false);
    };

    if (enableParallax) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [enableParallax]);

  const getTimeOfDayClass = () => {
    switch (timeOfDay) {
      case 'sunset':
        return 'sunset-mode';
      case 'night':
        return 'night-mode';
      default:
        return '';
    }
  };

  return (
    <div className={`unis-game-container ${className}`}>
      <style jsx>{`
        .unis-game-container {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
        }

        .background-image {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -2;
          transition: opacity 1s ease-in-out;
        }

        .background-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .parallax-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }

        .content-wrapper {
          position: relative;
          z-index: 1;
          min-height: 100vh;
        }

        /* Gradient Overlay for better text readability */
        .gradient-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background: linear-gradient(
            to bottom,
            rgba(26, 15, 46, 0) 0%,
            rgba(26, 15, 46, 0.3) 50%,
            rgba(26, 15, 46, 0.6) 100%
          );
          pointer-events: none;
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          .background-image img {
            object-position: center 30%;
          }
        }

        /* Loading state */
        .loading-background {
          background: linear-gradient(
            135deg,
            #7A5BA8 0%,
            #D490E8 50%,
            #FFB3E6 100%
          );
          animation: gradient-pulse 2s ease infinite;
        }

        @keyframes gradient-pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>

      {/* Background Image Layer */}
      <div 
        className={`background-image ${isLoading ? 'loading-background' : ''}`}
        style={{ opacity: isLoading ? 0.7 : 1 }}
      >
        <img 
          src="/assets/background/pixel-landscape.png" 
          alt="Unis.games pixel art landscape"
          onError={(e) => {
            // Fallback to CSS gradient if image fails to load
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Parallax Layers (if enabled) */}
      {enableParallax && (
        <div className="parallax-wrapper">
          <div 
            className="parallax-layer parallax-sky"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`
            }}
          />
          <div 
            className="parallax-layer parallax-mountains"
            style={{
              transform: `translateY(${scrollY * 0.3}px)`
            }}
          />
          <div 
            className="parallax-layer parallax-hills"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`
            }}
          />
        </div>
      )}

      {/* Gradient Overlay */}
      <div className="gradient-overlay" />

      {/* Time of Day Effect */}
      <div className={`unis-background ${getTimeOfDayClass()}`} />

      {/* Main Content */}
      <div className="content-wrapper">
        {children}
      </div>
    </div>
  );
};

/**
 * Glass Panel Component for content sections
 * Creates a glassmorphism effect over the pixel art background
 */
export const GlassPanel: React.FC<{
  children: React.ReactNode;
  className?: string;
  blur?: 'light' | 'medium' | 'heavy';
}> = ({ children, className = '', blur = 'medium' }) => {
  const blurAmount = {
    light: '5px',
    medium: '10px',
    heavy: '20px'
  }[blur];

  return (
    <div 
      className={`glass-panel ${className}`}
      style={{
        background: 'rgba(26, 15, 46, 0.85)',
        backdropFilter: `blur(${blurAmount})`,
        WebkitBackdropFilter: `blur(${blurAmount})`,
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 32px 0 rgba(149, 126, 200, 0.3)',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Usage Example:
 * 
 * import { BackgroundWrapper, GlassPanel } from './components/BackgroundWrapper';
 * 
 * function HomePage() {
 *   return (
 *     <BackgroundWrapper timeOfDay="day" enableParallax>
 *       <GlassPanel>
 *         <h1>Welcome to Unis.games</h1>
 *         <p>Your content here...</p>
 *       </GlassPanel>
 *     </BackgroundWrapper>
 *   );
 * }
 */

export default BackgroundWrapper;