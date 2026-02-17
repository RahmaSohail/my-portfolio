import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] h-24 bg-transparent backdrop-blur-xl border-b border-[#F8FAFC]/5 flex items-center px-10 md:px-20 justify-between">
        {/* Brand / Logo Area */}
        <div className="flex items-center gap-3 group cursor-default">

             <span className="font-black text-2xl tracking-tighter uppercase text-[#F8FAFC]">Rahma <span className="text-[#38BDF8]">Sohail</span></span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em]">
             {['Home', 'About', 'Resume', 'Skills', 'Projects', 'Contact'].map((item) => (
               <a 
                 key={item} 
                 href={`#${item.toLowerCase()}`} 
                 onClick={(e) => {
                   e.preventDefault();
                   const targetId = item.toLowerCase();
                   const element = document.getElementById(targetId);
                   if (element) {
                     // Force scroll to top for Home, smooth scroll for others
                     if (targetId === 'home') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                     } else {
                        const header = document.querySelector('header');
                        const headerHeight = header ? header.getBoundingClientRect().height : 0;
                        // Reduced buffer to 0 as requested to minimize space
                        const buffer = 0; 
                        
                        // Align element below header
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerHeight - buffer;

                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth"
                        });
                     }
                   }
                 }}
                 className="text-[#F8FAFC]/60 hover:text-[#F8FAFC] transition-colors duration-300 cursor-pointer"
               >
                 {item}
               </a>
             ))}
        </nav>
    </header>
  )
}

export default Header;
