import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        border: '2px solid rgba(255, 255, 255, 0.4)',
        pointerEvents: 'none',
        zIndex: 99999, // Keep it above everything
        backdropFilter: 'blur(2px)', // Optional: gives it a slightly frosted glass look
      }}
      animate={{
        x: mousePosition.x - 16, // Center the 32px circle
        y: mousePosition.y - 16,
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 400, 
        damping: 28, 
        mass: 0.1 
      }}
    />
  );
};

export default CustomCursor;
