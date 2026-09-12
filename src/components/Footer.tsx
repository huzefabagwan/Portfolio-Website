export default function Footer() {
  return (
    <footer className="dark-section py-12 border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-2xl font-bold font-['Space_Grotesk'] text-[#f0f0f0] tracking-tight">
            Huzefa Bagwan
          </span>
          <span className="text-[#a0a0ab] font-light mt-1 text-center md:text-left">
            Full Stack Developer <span className="text-[#333] px-2">|</span> AI/ML Enthusiast
          </span>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-2">
          <span className="text-[#555] font-mono text-sm">
            © 2026 Huzefa Bagwan
          </span>
          <span className="text-[#555] font-mono text-xs">
            Built with React / modern web technologies
          </span>
        </div>
      </div>
    </footer>
  );
}
