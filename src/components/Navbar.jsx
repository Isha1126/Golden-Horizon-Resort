import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goldColor = "#a58647";
  const navLinks = ['Home', 'About', 'Rooms', 'Gallery', 'Events', 'Contact'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
      isScrolled 
        ? 'bg-white shadow-sm border-neutral-200 py-3' 
        : 'bg-transparent border-transparent py-5'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex items-center justify-between">
        
        {/* Brand Lockup */}
        <div className={`flex flex-col transition-colors duration-500 ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
          <span className="text-2xl font-serif tracking-tighter leading-none">GOLDEN</span>
          <span className="text-[9px] uppercase tracking-[0.3em] font-medium opacity-70">Horizon Resort</span>
        </div>

        {/* Desktop Links (Hidden on screens smaller than LG) */}
        <ul className={`hidden lg:flex items-center space-x-10 ${isScrolled ? 'text-neutral-800' : 'text-white'}`}>
          {navLinks.map((item) => (
            <li key={item} className="group relative">
              <a href={`#${item.toLowerCase()}`} className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                {item}
              </a>
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#a58647] transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons & Mobile Toggle */}
        <div className="flex items-center space-x-4 md:space-x-6">
          {/* Action Buttons (Hidden on mobile phones, shown on small tablets up) */}
          <button className={`hidden sm:inline-block text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${isScrolled ? 'text-neutral-800 hover:text-[#a58647]' : 'text-white hover:text-[#c5a059]'}`}>
            Login / Join
          </button>
          
          <button 
            style={{ backgroundColor: goldColor }}
            className="hidden xs:inline-block px-5 md:px-8 py-2.5 md:py-3 text-[11px] font-bold text-white uppercase tracking-[0.2em] hover:opacity-90 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Book A Stay
          </button>

          {/* Mobile Hamburger Toggle (Hidden on Desktop) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span className={`block w-6 h-[2px] bg-current transition-transform duration-300 transform-gpu ${
              isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            } ${isScrolled || isMobileMenuOpen ? 'text-neutral-900' : 'text-white'}`} />
            
            <span className={`block w-6 h-[2px] bg-current transition-opacity duration-300 ${
              isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
            } ${isScrolled ? 'text-neutral-900' : 'text-white'}`} />
            
            <span className={`block w-6 h-[2px] bg-current transition-transform duration-300 transform-gpu ${
              isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            } ${isScrolled || isMobileMenuOpen ? 'text-neutral-900' : 'text-white'}`} />
          </button>
        </div>
      </div>

      {/* Pure CSS Mobile Navigation Menu Drawer */}
      <div className={`fixed inset-0 bg-white transition-all duration-500 ease-in-out transform-gpu lg:hidden ${
        isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
      }`}>
        <div className="h-full flex flex-col justify-center items-center px-8 py-24 space-y-8 bg-white">
          <ul className="flex flex-col items-center space-y-6 text-center">
            {navLinks.map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-serif tracking-widest text-neutral-900 uppercase hover:text-[#a58647] transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="w-full border-t border-neutral-100 my-4 max-w-[200px]" />
          
          {/* Fallback Action Links Inside Mobile Drawer */}
          <div className="flex flex-col items-center space-y-4 w-full max-w-[260px]">
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-800 py-2 w-full text-center hover:text-[#a58647] transition-colors"
            >
              Login / Join
            </button>
            <button 
              style={{ backgroundColor: goldColor }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-6 py-3 text-xs font-bold text-white uppercase tracking-[0.2em] w-full text-center shadow-md active:scale-95 transition-all"
            >
              Book A Stay
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;