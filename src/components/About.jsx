import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React', icon: () => <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="2"/><path d="M12 21.5c-4.7 0-8.5-4.2-8.5-9.5s3.8-9.5 8.5-9.5c4.7 0 8.5 4.2 8.5 9.5s-3.8 9.5-8.5 9.5z" transform="rotate(30 12 12)"/><path d="M12 21.5c-4.7 0-8.5-4.2-8.5-9.5s3.8-9.5 8.5-9.5c4.7 0 8.5 4.2 8.5 9.5s-3.8 9.5-8.5 9.5z" transform="rotate(90 12 12)"/><path d="M12 21.5c-4.7 0-8.5-4.2-8.5-9.5s3.8-9.5 8.5-9.5c4.7 0 8.5 4.2 8.5 9.5s-3.8 9.5-8.5 9.5z" transform="rotate(150 12 12)"/></svg> },
  { name: 'JavaScript', icon: () => <div className="w-5 h-5 bg-yellow-400 text-black flex items-center justify-center font-bold text-[8px] rounded-sm">JS</div> },
  { name: 'Node.js', icon: () => <svg className="w-6 h-6 text-green-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12,2L4.5,6.3v8.7L12,19.3l7.5-4.3V6.3L12,2z M12,16.8l-4.5-2.6v-5.2L12,6.4l4.5,2.6v5.2L12,16.8z"/></svg> },
  { name: 'Express', icon: () => <div className="text-[10px] font-bold tracking-tighter uppercase">Express</div> },
  { name: 'MongoDB', icon: () => <div className="w-2 h-4 bg-green-600 rounded-full rotate-12" /> },
  { name: 'Next.js', icon: () => <div className="font-black text-xs uppercase px-1 border border-current rounded">Next.js</div> },
  { name: 'Git', icon: () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v7m0 6v7m-7-7h14"/></svg> },
  { name: 'HTML', icon: () => <div className="text-[10px] font-black border border-current px-1 leading-tight">HTML5</div> },
  { name: 'CSS', icon: () => <div className="text-[10px] font-black border border-current px-1 rounded-full leading-tight">CSS3</div> }
];

const SkillsMarquee = () => {
  const [isPaused, setIsPaused] = useState(false);
  // Use a tripled list for seamless looping on wider screens
  const loopedSkills = [...skills, ...skills, ...skills];
  
  return (
    <div 
      className="relative w-full overflow-hidden py-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div 
        className="flex gap-8 md:gap-12 whitespace-nowrap items-center w-max cursor-default px-4"
        animate={{ x: isPaused ? undefined : ["0%", "-33.33%"] }}
        transition={{ 
          duration: 45, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {loopedSkills.map((skill, i) => (
          <div 
            key={i} 
            className="flex items-center gap-3 md:gap-4 group shrink-0 px-4 md:px-6 py-3 md:py-4 rounded-2xl bg-[#151515]/60 backdrop-blur-sm border border-[#14B8A6]/20 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-500 cursor-pointer"
          >
            <div className="text-[#14B8A6] group-hover:text-[#D4AF37] group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.8)] transition-all duration-500 transform group-hover:scale-110 text-lg md:text-xl">
              <skill.icon />
            </div>
            <span className="text-[#E5E7EB]/80 text-xs md:text-sm font-bold uppercase tracking-wider group-hover:text-[#E5E7EB] group-hover:drop-shadow-[0_0_5px_rgba(229,231,235,0.5)] transition-all duration-500">
              {skill.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const About = () => {
  return (
    <section className="py-12 md:py-16 max-w-7xl mx-auto px-10 border-t border-[#F8FAFC]/5" id="about">
      <div className="max-w-4xl mx-auto md:mx-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14B8A6]/5 border border-[#14B8A6]/10 mb-8">
            <span className="text-[#14B8A6] text-[9px] font-black uppercase tracking-[0.3em]">Developer Focus</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-[#E5E7EB] mb-8 leading-[1.15]">
            Building modern web <br /> 
            applications with the <span className="text-[#D4AF37]">MERN Stack.</span>
          </h2>

          <p className="text-[#F8FAFC]/70 text-base md:text-lg leading-relaxed max-w-2xl font-medium mb-4">
            I focus on building responsive interfaces and reliable backend logic using MongoDB, Express, React, and Node.js. 
            My goal is to create functional, user-friendly web applications through clean code and effective problem-solving 
            at every level of the stack.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="pt-0 overflow-hidden">
           <SkillsMarquee />
        </div>
      </motion.div>
    </section>
  );
};

export default About;
