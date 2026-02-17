import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target;
      // Check for clickable elements more broadly
      const isClickable = target.tagName === 'A' || 
                          target.tagName === 'BUTTON' || 
                          target.closest('a') || 
                          target.closest('button') ||
                          window.getComputedStyle(target).cursor === 'pointer';
      
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return (
    <>
      <style>{`
        body { cursor: none; }
        a, button, input, textarea, [role="button"] { cursor: none !important; }
      `}</style>

      {/* Trailing Ring - Smooth Follow */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] rounded-full border border-[#38BDF8] mix-blend-screen"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "rgba(56, 189, 248, 0.1)" : "transparent",
          borderColor: isHovering ? "rgba(56, 189, 248, 0.5)" : "#38BDF8"
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      />

      {/* Center Dot - Precise Tracking */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-[#38BDF8] rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          opacity: isHovering ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 1500, damping: 50, mass: 0.1 }}
      />
    </>
  );
};

export default CustomCursor;
