import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer Ring Cursor */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-black mix-blend-difference transition-transform duration-100 ease-out hidden md:block ${
          isHovered ? 'scale-150 bg-black/20' : isClicked ? 'scale-75' : 'scale-100'
        }`}
        style={{
          width: '36px',
          height: '36px',
          transform: `translate3d(${pos.x - 18}px, ${pos.y - 18}px, 0) scale(${isHovered ? 1.6 : isClicked ? 0.7 : 1})`,
          transition: 'transform 0.15s cubic-bezier(0.2, 0.9, 0.3, 1)'
        }}
      />
      {/* Inner Dot Cursor */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 w-2 h-2 bg-black rounded-full mix-blend-difference hidden md:block"
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`
        }}
      />
    </>
  );
}
