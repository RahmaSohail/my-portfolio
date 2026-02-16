import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectNFTCard from './ProjectNFTCard';

const PortfolioSlider = ({ projects }) => {
  // Triple the list for infinite looping
  const displayProjects = [...projects, ...projects, ...projects];
  // Start with the second project of the middle set to ensure centering
  const [index, setIndex] = useState(projects.length + 1); 
  const x = useMotionValue(0);

  const handleNext = () => setIndex(prev => prev + 1);
  const handlePrev = () => setIndex(prev => prev - 1);

  const onDragEnd = (event, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset < -50 || velocity < -500) handleNext();
    else if (offset > 50 || velocity > 500) handlePrev();
  };

  // Logic to center the active card perfectly within the viewport
  // while respecting the forced px-[15%] md:px-[35%] padding
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 290 : 380;
    const gap = 32;
    // Exactly match the padding from the CSS classes
    const padding = isMobile ? window.innerWidth * 0.15 : window.innerWidth * 0.35;
    
    // Position = Padding + (index * (cardWidth + gap))
    // We want: Position + translateX + (cardWidth / 2) = window.innerWidth / 2
    const targetX = (window.innerWidth / 2) - padding - (index * (cardWidth + gap)) - (cardWidth / 2);

    const controls = animate(x, targetX, {
      type: 'spring',
      stiffness: 260,
      damping: 26,
      onComplete: () => {
        // Infinite loop snapping: if we leave the middle set, snap back to it instantly
        if (index >= projects.length * 2) {
          const newIndex = index - projects.length;
          const snapX = (window.innerWidth / 2) - padding - (newIndex * (cardWidth + gap)) - (cardWidth / 2);
          x.set(snapX);
          setIndex(newIndex);
        } else if (index < projects.length) {
          const newIndex = index + projects.length;
          const snapX = (window.innerWidth / 2) - padding - (newIndex * (cardWidth + gap)) - (cardWidth / 2);
          x.set(snapX);
          setIndex(newIndex);
        }
      }
    });

    return controls.stop;
  }, [index, projects.length, x]);


  return (
    <div className="relative w-full overflow-hidden py-12">
      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-20 z-40">
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(212,175,55,0.1)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePrev}
          className="p-4 rounded-full border border-[#E5E7EB]/10 backdrop-blur-md hover:border-[#D4AF37]/50 transition-all duration-300"
        >
          <ChevronLeft size={24} className="text-[#E5E7EB] hover:text-[#D4AF37] transition-colors" />
        </motion.button>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-20 z-40">
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(212,175,55,0.1)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleNext}
          className="p-4 rounded-full border border-[#E5E7EB]/10 backdrop-blur-md hover:border-[#D4AF37]/50 transition-all duration-300"
        >
          <ChevronRight size={24} className="text-[#E5E7EB] hover:text-[#D4AF37] transition-colors" />
        </motion.button>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        style={{ x }}
        onDragEnd={onDragEnd}
        className="flex gap-8 px-[15%] md:px-[35%] cursor-grab active:cursor-grabbing"
      >
        {displayProjects.map((project, i) => (
          <ProjectNFTCard 
            key={`${project.id}-${i}`} 
            project={project} 
            isFocused={i === index} 
          />
        ))}
      </motion.div>

      {/* Indicators */}
      <div className="flex justify-center gap-3 mt-16">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i + projects.length)}
            className={`h-1.5 transition-all duration-500 rounded-full ${i === (index % projects.length) ? 'w-10 bg-[#D4AF37]' : 'w-2 bg-[#E5E7EB]/10'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PortfolioSlider;
