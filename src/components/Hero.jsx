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
    className={`absolute z-20 flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1E293B]/80 border border-[#F8FAFC]/10 backdrop-blur-md shadow-2xl ${className}`}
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
        <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-[#00FF9D]/20 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-10 w-full flex flex-col lg:flex-row items-center justify-between lg:gap-40 gap-20">
        
        {/* Left Content Side */}
        <div className="flex-1 text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#38BDF8]/10 to-[#8B5CF6]/10 border border-[#38BDF8]/20 mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8] animate-pulse" />
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-transparent bg-clip-text text-xs font-black uppercase tracking-[0.2em]">Available for projects</span>
            </div>

            <h1 className="text-7xl md:text-8xl xl:text-9xl font-black uppercase leading-[0.85] tracking-tighter text-[#F8FAFC] mb-8 drop-shadow-2xl">
              Rahma <br />
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#00FF9D] text-transparent bg-clip-text animate-gradient-x">Sohail</span>
            </h1>

            <p className="text-[#F8FAFC]/80 text-lg md:text-xl leading-relaxed max-w-xl mb-12 font-medium">
              Building the future of web with clean code and exceptional user experiences. 
              Focused on <span className="text-[#38BDF8] font-bold drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">MERN Stack Excellence</span>.
            </p>

            <div className="flex flex-wrap gap-6">
              <a href="#contact" className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-white font-black uppercase text-xs tracking-[0.2em] shadow-[0_20px_40px_-10px_rgba(56,189,248,0.5)] hover:shadow-[0_20px_50px_-10px_rgba(139,92,246,0.6)] hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10">Contact Me</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a href="/resume.pdf" download="Rahma_Sohail_Resume.pdf" className="px-10 py-5 rounded-2xl bg-[#F8FAFC]/5 border border-[#F8FAFC]/10 text-[#F8FAFC] font-black uppercase text-xs tracking-[0.2em] hover:bg-[#F8FAFC]/10 hover:border-[#F8FAFC]/30 transition-all duration-300 backdrop-blur-sm">
                Download Resume
              </a>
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
            {/* Glowing background rings */}
            <div className="absolute inset-0 rounded-full border-2 border-[#38BDF8]/30 scale-110 shadow-[0_0_30px_rgba(56,189,248,0.2)] animate-pulse" />
            <div className="absolute inset-0 rounded-full border-2 border-[#8B5CF6]/30 scale-125 shadow-[0_0_30px_rgba(139,92,246,0.2)] animate-pulse delay-75" />

            {/* Main Portrait Container - Clean Minimalist Styling */}
            <div className="absolute inset-0 rounded-[4rem] md:rounded-[6.5rem] p-[1.5px] bg-gradient-to-br from-[#38BDF8]/40 via-[#8B5CF6]/20 to-[#00FF9D]/40 shadow-[0_0_30px_rgba(56,189,248,0.12)] group transition-all duration-700 hover:shadow-[0_0_40px_rgba(56,189,248,0.18)] hover:scale-[1.01]">
              
              <div className="w-full h-full rounded-[3.95rem] md:rounded-[6.45rem] bg-[#0F172A] overflow-hidden relative p-3 md:p-6">
                
                <div className="relative w-full h-full rounded-[3rem] md:rounded-[5rem] overflow-hidden border border-[#F8FAFC]/3">
                  {/* Subtle cool-tone layer */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/10 via-transparent to-[#8B5CF6]/10 opacity-30 z-10 pointer-events-none" />
                  
                  {/* Image Depth Shadow */}
                  <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] z-10 pointer-events-none" />

                  {/* Portrait image */}
                  <img
                    src="/potrait.png"
                    alt="Rahma Sohail - Professional Portrait"
                    className="w-full h-full object-cover object-[center_12%] transition-transform duration-1000 scale-[1.1] group-hover:scale-[1.12]"
                  />
                </div>

                {/* Bottom Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent opacity-90 z-20 pointer-events-none" />
              </div>
            </div>

            {/* Floating Skill Icons */}
            <FloatingIcon icon="CSS"   color="#68217a" className="-top-10 -left-10 md:-top-16 md:-left-16"   delay={0.5} />
            <FloatingIcon icon="JS"   color="#f7df1e" className="top-20 -right-12 md:top-24 md:-right-20"    delay={1}   />
            <FloatingIcon icon="Node" color="#777bb4" className="bottom-12 -left-12 md:bottom-16 md:-left-24" delay={1.5} />
            <FloatingIcon icon="React" color="#61dbfb" className="-bottom-10 right-10 md:-bottom-16 md:right-24" delay={2} />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
