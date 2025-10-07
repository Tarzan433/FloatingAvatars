import { useEffect, useRef, useState } from 'react';

interface FloatingAvatarProps {
  src: string;
  alt: string;
  index: number;
  onClick?: () => void;
}

export default function FloatingAvatar({ src, alt, index, onClick }: FloatingAvatarProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState({ dx: 0, dy: 0 });
  const [avatarSize, setAvatarSize] = useState(80);

  useEffect(() => {
    // Calculate responsive avatar size based on screen width
    const updateAvatarSize = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 640) {
        // Mobile: smaller avatars
        setAvatarSize(50);
      } else if (screenWidth < 1024) {
        // Tablet: medium avatars
        setAvatarSize(65);
      } else {
        // Desktop: full size
        setAvatarSize(80);
      }
    };

    updateAvatarSize();
    window.addEventListener('resize', updateAvatarSize);

    return () => window.removeEventListener('resize', updateAvatarSize);
  }, []);

  useEffect(() => {
    if (!imgRef.current) return;

    // Initialize random position and velocity with responsive bounds
    const randomX = Math.random() * (window.innerWidth - avatarSize);
    const randomY = Math.random() * (window.innerHeight - avatarSize);
    
    // Slower speed on mobile for better performance and UX
    const isMobile = window.innerWidth < 640;
    const baseSpeed = isMobile ? 0.3 : 0.5;
    const dx = (Math.random() > 0.5 ? 1 : -1) * baseSpeed;
    const dy = (Math.random() > 0.5 ? 1 : -1) * baseSpeed;

    setPosition({ x: randomX, y: randomY });
    setVelocity({ dx, dy });

    let animationFrameId: number;
    let currentX = randomX;
    let currentY = randomY;
    let currentDx = dx;
    let currentDy = dy;

    const move = () => {
      currentX += currentDx;
      currentY += currentDy;

      // Bounce off walls with responsive boundaries
      const maxX = window.innerWidth - avatarSize;
      const maxY = window.innerHeight - avatarSize;

      if (currentX < 0 || currentX > maxX) {
        currentDx *= -1;
        currentX = Math.max(0, Math.min(currentX, maxX));
      }
      if (currentY < 0 || currentY > maxY) {
        currentDy *= -1;
        currentY = Math.max(0, Math.min(currentY, maxY));
      }

      setPosition({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(move);
    };

    animationFrameId = requestAnimationFrame(move);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [avatarSize]);

  const handleClick = () => {
    console.log(`Avatar ${index + 1} clicked!`);
    onClick?.();
  };

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className="absolute rounded-lg sm:rounded-xl md:rounded-2xl shadow-md sm:shadow-lg 
                 hover:scale-105 active:scale-95 transition-transform cursor-pointer object-cover
                 touch-manipulation select-none"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${avatarSize}px`,
        height: `${avatarSize}px`,
        willChange: 'transform',
      }}
      onClick={handleClick}
      onTouchEnd={(e) => {
        e.preventDefault();
        handleClick();
      }}
      data-testid={`floating-avatar-${index}`}
    />
  );
}
