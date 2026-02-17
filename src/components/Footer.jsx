
const Footer = () => {
  return (
    <footer className="border-t border-[#F8FAFC]/5 bg-[#0F172A] py-12 mt-32" id="contact">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side - Copyright */}
        <div className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Rahma Sohail. All rights reserved.
        </div>

        {/* Right Side - Social Links */}
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/rahma-sohail-08773236b" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#38BDF8] transition-colors text-sm font-black uppercase tracking-widest">LinkedIn</a>
          <a href="https://github.com/RahmaSohail" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#38BDF8] transition-colors text-sm font-black uppercase tracking-widest">GitHub</a>
          <a href="#" className="text-zinc-400 hover:text-[#38BDF8] transition-colors text-sm font-black uppercase tracking-widest">Twitter</a>
          <a href="#" className="text-zinc-400 hover:text-[#38BDF8] transition-colors text-sm font-black uppercase tracking-widest">Instagram</a>
        </div>
        
      </div>
    </footer>
  )
}

export default Footer
