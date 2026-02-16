
const Footer = () => {
  return (
    <footer className="border-t border-[#E5E7EB]/5 bg-[#0A0A0A] py-12 mt-32 relative z-10" id="footer">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side - Copyright */}
        <div className="text-[#E5E7EB]/40 text-sm font-medium">
          © {new Date().getFullYear()} Rahma Sohail. All rights reserved.
        </div>

        {/* Right Side - Social Links */}
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/rahma-sohail-08773236b" target="_blank" rel="noopener noreferrer" className="text-[#E5E7EB]/60 hover:text-[#14B8A6] transition-colors text-sm font-black uppercase tracking-widest">LinkedIn</a>
          <a href="https://github.com/RahmaSohail" target="_blank" rel="noopener noreferrer" className="text-[#E5E7EB]/60 hover:text-[#14B8A6] transition-colors text-sm font-black uppercase tracking-widest">GitHub</a>
          <a href="#" className="text-[#E5E7EB]/60 hover:text-[#14B8A6] transition-colors text-sm font-black uppercase tracking-widest">Twitter</a>
          <a href="#" className="text-[#E5E7EB]/60 hover:text-[#14B8A6] transition-colors text-sm font-black uppercase tracking-widest">Instagram</a>
        </div>
        
      </div>
    </footer>
  )
}

export default Footer
