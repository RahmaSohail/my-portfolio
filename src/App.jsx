import { motion } from 'framer-motion'
import Footer from './components/Footer'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <div className="min-h-screen text-[#F8FAFC] font-sans selection:bg-[#38BDF8]/30 overflow-x-hidden">
      {/* Sidebar - Minimalist Border as background line */}
      <div className="fixed left-0 top-0 bottom-0 w-16 border-r border-[#F8FAFC]/5 z-50 pointer-events-none hidden lg:block" />

      {/* Main Content Area */}
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        {/* Header - Fixed & Full Width */}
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

        {/* Main Content - Added Top Padding to prevent overlap */}
        <main className="flex-1 pt-24">
            <Hero />
            <About />
            
            {/* Skills Section */}
            <section className="pt-10 pb-16 px-10 max-w-7xl mx-auto" id="skills">
              <div className="flex flex-col items-center mb-16">
                 <motion.h2 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.1 }}
                   className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#F8FAFC] mb-12 text-center"
                 >
                   Technical Stack & <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#EC4899] text-transparent bg-clip-text animate-gradient-x">Specialized Services</span>
                 </motion.h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {/* Frontend Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="group relative border border-[#38BDF8]/50 bg-[#111827]/40 backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-6 shadow-[0_0_20px_rgba(56,189,248,0.15)] hover:border-[#38BDF8] hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all duration-500"
                  >
                    <div className="w-16 h-16 rounded-2xl border-2 border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.2)] mx-auto">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                      </svg>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-black text-[#F8FAFC]">Frontend</h3>
                      <p className="text-[#F8FAFC]/40 text-sm leading-relaxed">
                        Responsive UI/UX development using modern web frameworks.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                      {['React JS', 'Next JS', 'Tailwind', 'MUI', 'Html/CSS'].map(tag => (
                        <span key={tag} className="px-3 py-1.5 rounded-lg bg-[#38BDF8]/5 border border-[#38BDF8]/10 text-[#38BDF8] text-[10px] font-black uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                 {/* Backend Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="group relative border border-[#A855F7]/50 bg-[#111827]/40 backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-6 shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:border-[#A855F7] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-500"
                  >
                    <div className="w-16 h-16 rounded-2xl border-2 border-[#A855F7]/30 flex items-center justify-center text-[#A855F7] shadow-[0_0_20px_rgba(168,85,247,0.2)] mx-auto">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3V3.75a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3m-13.5 0a3 3 0 0 0-3 3v3.75a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3V17.25a3 3 0 0 0-3-3" />
                      </svg>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-black text-[#F8FAFC]">Backend</h3>
                      <p className="text-[#F8FAFC]/40 text-sm leading-relaxed">
                        Secure server-side logic and scalable API architecture.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                      {['Node JS', 'Express', 'REST APIs', 'Python'].map(tag => (
                        <span key={tag} className="px-3 py-1.5 rounded-lg bg-[#A855F7]/5 border border-[#A855F7]/10 text-[#A855F7] text-[10px] font-black uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                 {/* Database Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="group relative border border-[#10B981]/50 bg-[#111827]/40 backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-6 shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:border-[#10B981] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-500"
                  >
                    <div className="w-16 h-16 rounded-2xl border-2 border-[#10B981]/30 flex items-center justify-center text-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.2)] mx-auto">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                      </svg>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-black text-[#F8FAFC]">Database</h3>
                      <p className="text-[#F8FAFC]/40 text-sm leading-relaxed">
                        Schema modeling and secure data integrity management.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                      {['Mongo DB', 'Mongoose', 'MySQL', 'Auth'].map(tag => (
                        <span key={tag} className="px-3 py-1.5 rounded-lg bg-[#10B981]/5 border border-[#10B981]/10 text-[#10B981] text-[10px] font-black uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
              </div>
            </section>
            {/* Resume Section */}
            <div className="max-w-7xl mx-auto px-10">
              <Resume />
            </div>

            {/* Portfolio Section */}
            <div className="max-w-7xl mx-auto px-10">
              <Portfolio />
            </div>
            
            {/* Contact Section */}
            <Contact />
            
            <Footer />
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}

export default App
