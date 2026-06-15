import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-950/80 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#explore" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5.5 h-5.5 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M12 3a9 9 0 0 1 9 9m-9-9a9 9 0 0 0-9 9m9 9a9 9 0 0 1 9-9m-9 9a9 9 0 0 0-9-9" />
              </svg>
            </div>
            <span className="text-lg md:text-xl font-black tracking-widest text-white font-sans uppercase">
              Pangaea <span className="text-cyan-400 font-light">AI</span>
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#explore" className="text-xs font-bold text-gray-300 hover:text-cyan-400 transition-colors uppercase tracking-widest">Explore</a>
            <a href="#features" className="text-xs font-bold text-gray-300 hover:text-cyan-400 transition-colors uppercase tracking-widest">Features</a>
            <a href="#architecture" className="text-xs font-bold text-gray-300 hover:text-cyan-400 transition-colors uppercase tracking-widest">Architecture</a>
            <a href="#metrics" className="text-xs font-bold text-gray-300 hover:text-cyan-400 transition-colors uppercase tracking-widest">Metrics</a>
          </nav>

          {/* Right Action */}
          <div className="flex items-center">
            <a
              href="#explore"
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-400 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Launch Console
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
