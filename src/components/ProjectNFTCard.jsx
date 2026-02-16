import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectNFTCard = ({ project, isFocused }) => {
  return (
    <motion.div
      onTap={() => {
        if (project.link && project.link !== '#') {
          window.open(project.link, '_blank', 'noopener,noreferrer');
        }
      }}
      animate={{ 
        scale: isFocused ? 1.05 : 0.9,
        opacity: isFocused ? 1 : 0.4,
        rotateY: isFocused ? 0 : 15 
      }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-[290px] md:w-[380px] flex-shrink-0 bg-[#151515] border border-[#E5E7EB]/5 rounded-[2rem] overflow-hidden p-5 group transition-shadow duration-500 cursor-pointer ${isFocused ? 'shadow-[0_0_50px_rgba(212,175,55,0.1)] border-[#D4AF37]/30' : 'border-[#E5E7EB]/5'}`}
    >
      {/* Image Container */}
      <div className="relative aspect-[16/11] rounded-2xl overflow-hidden mb-6 bg-[#1E293B]">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Teal/Gold Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#14B8A6]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="px-1 pb-2">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#14B8A6] bg-[#14B8A6]/10 px-3 py-1 rounded-full border border-[#14B8A6]/20">
            {project.category}
          </span>
          <div className="flex gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-[#1E293B]" />
             <div className="w-1.5 h-1.5 rounded-full bg-[#1E293B]" />
             <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-[#E5E7EB] mb-3 tracking-tight group-hover:text-[#D4AF37] transition-colors">
          {project.title}
        </h3>
        
        <p className="text-sm leading-relaxed text-[#F8FAFC]/60 mb-8 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-[#F8FAFC]/5">
          <motion.a 
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#E5E7EB] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            View Project
            <ArrowUpRight size={16} className="text-[#D4AF37]" />
          </motion.a>
          
          <div className="flex -space-x-2">
             {[1,2,3].map(i => (
               <div key={i} className="w-7 h-7 rounded-full border-2 border-[#0F172A] bg-[#1E293B] overflow-hidden">
                 <img src={`https://i.pravatar.cc/100?u=${i+project.id}`} alt="user" className="w-full h-full object-cover opacity-80" />
               </div>
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectNFTCard;
