import React from 'react';
import { motion } from 'framer-motion';

const FloatingIcon = ({ icon, color, className, delay = 0 }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [-15, 15, -15], rotate: [0, 5, -5, 0] }}
    transition={{ 
      duration: 6, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay: delay 
    }}
    className={`absolute z-20 flex items-center justify-center w-16 h-16 rounded-2xl bg-[#151515]/90 border border-[#E5E7EB]/10 backdrop-blur-md shadow-xl ${className}`}
  >
    <span style={{ color }} className="text-xl font-black">{icon}</span>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-50" />
  </motion.div>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-10 py-12" id="home">
      {/* Enhanced Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#8B5CF6]/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[#38BDF8]/20 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-700" />
        <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-[#EC4899]/20 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-10 w-full flex flex-col lg:flex-row items-center justify-between lg:gap-40 gap-20">
        
        {/* Left Content Side */}
        <div className="flex-1 text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#14B8A6]/10 to-[#D4AF37]/10 border border-[#14B8A6]/20 mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-[#14B8A6] shadow-[0_0_10px_#14B8A6] animate-pulse" />
              <span className="bg-gradient-to-r from-[#14B8A6] to-[#D4AF37] text-transparent bg-clip-text text-xs font-black uppercase tracking-[0.2em]">Available for projects</span>
            </div>

            <h1 className="text-7xl md:text-8xl xl:text-9xl font-black uppercase leading-[0.85] tracking-tighter text-[#E5E7EB] mb-8 drop-shadow-2xl">
              Rahma <br />
              <span className="bg-gradient-to-r from-[#14B8A6] via-[#D4AF37] to-[#B87333] text-transparent bg-clip-text animate-gradient-x">Sohail</span>
            </h1>

            <p className="text-[#F8FAFC]/80 text-lg md:text-xl leading-relaxed max-w-xl mb-12 font-medium">
              Building the future of web with clean code and exceptional user experiences. 
              Focused on <span className="text-[#38BDF8] font-bold drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">MERN Stack Excellence</span>.
            </p>

            <div className="flex flex-wrap gap-6">
              <a href="#contact" className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#B87333] text-black font-black uppercase text-xs tracking-[0.2em] shadow-[0_20px_40px_-10px_rgba(212,175,55,0.4)] hover:shadow-[0_20px_50px_-10px_rgba(184,115,51,0.5)] hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10 text-[#0F172A]">Contact Me</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#B87333] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a href="#resume" className="px-10 py-5 rounded-2xl bg-[#E5E7EB]/5 border border-[#E5E7EB]/10 text-[#E5E7EB] font-black uppercase text-xs tracking-[0.2em] hover:bg-[#E5E7EB]/10 hover:border-[#E5E7EB]/30 transition-all duration-300 backdrop-blur-sm">
                Download Resume
              </a>
            </div>
            
            <div className="mt-16 flex items-center gap-8">
                <div className="flex flex-col group cursor-default">
                    <span className="text-3xl font-black text-[#E5E7EB] group-hover:text-[#14B8A6] transition-colors duration-300">1+</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#E5E7EB]/60 font-bold group-hover:text-[#E5E7EB] transition-colors duration-300">Years Experience</span>
                </div>
                <div className="w-px h-10 bg-gradient-to-b from-[#38BDF8]/0 via-[#38BDF8]/50 to-[#38BDF8]/0" />
                <div className="flex flex-col group cursor-default">
                    <span className="text-3xl font-black text-[#E5E7EB] group-hover:text-[#D4AF37] transition-colors duration-300">10+</span>
                    <span className="text-[10px] uppercase tracking-widest text-[#E5E7EB]/60 font-bold group-hover:text-[#E5E7EB] transition-colors duration-300">Projects Done</span>
                </div>
            </div>
          </motion.div>
        </div>

        {/* Right Content Side (Visuals) */}
        <div className="flex-1 relative order-1 lg:order-2 lg:translate-x-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-72 h-72 md:w-[450px] md:h-[450px]"
          >
            {/* Vibrant Background Rings */}
            <div className="absolute inset-0 rounded-full border-2 border-[#38BDF8]/30 scale-110 shadow-[0_0_30px_rgba(56,189,248,0.2)] animate-pulse" />
            <div className="absolute inset-0 rounded-full border-2 border-[#8B5CF6]/30 scale-125 shadow-[0_0_30px_rgba(139,92,246,0.2)] animate-pulse delay-75" />
            
            {/* Main Portrait Container */}
            <div className="absolute inset-0 rounded-[4rem] md:rounded-[6rem] rotate-6 border border-[#F8FAFC]/20 overflow-hidden bg-[#1E293B]/60 backdrop-blur-xl shadow-2xl group transition-all duration-500 hover:rotate-3 hover:scale-105">
               <div className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/20 via-transparent to-[#8B5CF6]/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="w-full h-full p-4">
                  <div className="w-full h-full rounded-[3rem] md:rounded-[5rem] overflow-hidden bg-[#0F172A] border-4 border-[#1E293B] flex items-center justify-center relative shadow-inner">
                     {/* IMAGE SPACE */}
                     <div className="relative z-10 text-center">
                        <span className="text-8xl font-black bg-gradient-to-br from-[#38BDF8] to-[#8B5CF6] text-transparent bg-clip-text mb-2 block drop-shadow-2xl">RS</span>
                        <span className="text-[#F8FAFC]/60 font-bold uppercase tracking-widest text-xs">Professional<br/>Portrait</span>
                     </div>
                     
                     {/* Dynamic Glow Effect behind initials */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                     
                     {/* You can replace the above div with your img tag later */}
                     {/* <img src="/path-to-your-image.jpg" className="w-full h-full object-cover" /> */}
                  </div>
               </div>

            </div>

            {/* Floating Skill Icons */}
            <FloatingIcon icon="CSS" color="#68217a" className="-top-10 -left-10 md:-top-16 md:-left-16" delay={0.5} />
            <FloatingIcon icon="JS" color="#f7df1e" className="top-20 -right-12 md:top-24 md:-right-20" delay={1} />
            <FloatingIcon icon="Node" color="#777bb4" className="bottom-12 -left-12 md:bottom-16 md:-left-24" delay={1.5} />
            <FloatingIcon icon="React" color="#61dbfb" className="-bottom-10 right-10 md:-bottom-16 md:right-24" delay={2} />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
