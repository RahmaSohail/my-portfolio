import React from 'react';
import { motion } from 'framer-motion';
import PortfolioSlider from './PortfolioSlider';

const projectsData = [
  {
    id: 1,
    title: 'POS System',
    category: 'Websites',
    description: 'A robust Point of Sale system for tracking real-time sales and inventory management.',
    image: '/portfolio/pos_mockup.png',
    link: 'https://pos.ztesting.site/'
  },
  {
    id: 2,
    title: 'HR Management',
    category: 'Websites',
    description: 'A high-performance HR management platform with seamless payroll and employee tracking.',
    image: '/portfolio/hr_new.jpg',
    link: 'https://hr.ztesting.site/'
  },
  {
    id: 3,
    title: 'Shoeman',
    category: 'Websites',
    description: 'Main project platform showcasing various testing and development services.',
    image: '/portfolio/shoeman_mockup.png',
    link: 'https://ztesting.site/'
  },
  {
    id: 4,
    title: 'Digital Aura',
    category: 'Websites',
    description: 'A premium digital agency website for creative solutions and modern branding.',
    image: '/portfolio/digitalaura_new.png',
    link: 'https://digitalaura.se/'
  },

];

const Portfolio = () => {
  return (
    <section className="pt-0 md:pt-0 pb-8 w-full overflow-hidden bg-transparent" id="projects">
      <div className="max-w-6xl mx-auto px-6 mb-2 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[#38BDF8] text-xs font-black uppercase tracking-[0.4em]">Showcase</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-[#F8FAFC] mb-2 text-center"
        >
          Latest <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#EC4899] text-transparent bg-clip-text animate-gradient-x">Portfolio</span>
        </motion.h2>
      </div>

      {/* 3D Slider Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <PortfolioSlider projects={projectsData} />
      </motion.div>
    </section>
  );
};

export default Portfolio;
