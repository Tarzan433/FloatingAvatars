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

  useEffect(() => {
    if (!imgRef.current) return;

    // Initialize random position and velocity
    const randomX = Math.random() * (window.innerWidth - 80);
    const randomY = Math.random() * (window.innerHeight - 80);
    const speed = 10 + Math.random() * 20;
    const dx = (Math.random() > 0.5 ? 1 : -1) * 0.5;
    const dy = (Math.random() > 0.5 ? 1 : -1) * 0.5;

    setPosition({ x: randomX, y: randomY });
    setVelocity({ dx, dy });

    // Set animation duration
    imgRef.current.style.animationDuration = `${speed}s`;

    let animationFrameId: number;
    let currentX = randomX;
    let currentY = randomY;
    let currentDx = dx;
    let currentDy = dy;

    const move = () => {
      currentX += currentDx;
      currentY += currentDy;

      // Bounce off walls
      if (currentX < 0 || currentX > window.innerWidth - 80) {
        currentDx *= -1;
        currentX = Math.max(0, Math.min(currentX, window.innerWidth - 80));
      }
      if (currentY < 0 || currentY > window.innerHeight - 80) {
        currentDy *= -1;
        currentY = Math.max(0, Math.min(currentY, window.innerHeight - 80));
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
  }, []);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className="absolute w-20 h-20 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer object-cover"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onClick={() => {
        console.log(`Avatar ${index + 1} clicked!`);
        onClick?.();
      }}
      data-testid={`floating-avatar-${index}`}
    />
  );
}