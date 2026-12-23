import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only apply custom cursor on desktop
    const mql = window.matchMedia('(pointer: fine)');
    if (!mql.matches) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Create a style element for the hover state to hide cursor on interactive elements too
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      a, button, [role="button"], input, select, textarea, .cursor-pointer {
        cursor: none !important;
      }
    `;
    document.head.appendChild(styleEl);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.body.style.cursor = 'auto';
      document.head.removeChild(styleEl);
    };
  }, []);

  if (!isVisible) return null;

  return createPortal(
    <>
      <div 
        className="fixed w-[9px] h-[9px] rounded-full pointer-events-none z-[100003] transition-transform duration-100 ease-out"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          backgroundColor: 'var(--cursor-dot)',
          transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})`
        }}
      />
      <div 
        className="fixed w-[34px] h-[34px] border-[1.5px] rounded-full pointer-events-none z-[100002] transition-all duration-200 ease-out"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          borderColor: 'var(--cursor-ring)',
          transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})`
        }}
      />
    </>,
    document.body
  );
}
