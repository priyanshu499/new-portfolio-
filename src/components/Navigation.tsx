import React, { useState, useEffect } from 'react';
import { Sun, Moon, Download, Menu, X } from 'lucide-react';

interface NavigationProps {
  onOpenResume: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenResume }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Section intersection detection
      const sections = ['home', 'projects', 'skills', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    document.documentElement.classList.toggle('light-theme');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#050907]/85 backdrop-blur-md border-b border-[#1F2C23]/80 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Lockup: [ PS ] Priyanshu Singh */}
        <a
          href="#home"
          className="group flex items-center gap-2 text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap select-none"
        >
          <div className="flex items-center text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612] text-[#A3CB20] group-hover:border-[#A3CB20]/60 group-hover:shadow-[0_0_12px_rgba(163,203,32,0.3)] transition-all">
            <span className="text-[#FAFAFA] font-light mr-0.5">[</span>
            <span className="text-[#C7E660]">PS</span>
            <span className="text-[#FAFAFA] font-light ml-0.5">]</span>
          </div>
          <span className="text-[#FAFAFA] group-hover:text-white transition-colors">
            Priyanshu <span className="text-[#C7E660]">Singh</span>
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap ${isActive ? 'text-[#C7E660] font-semibold' : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
                  }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#A3CB20] to-[#C7E660] rounded-full shadow-[0_0_8px_#C7E660]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Cluster: Theme Toggle + Resume */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
            className="w-8 h-8 rounded-full flex items-center justify-center border border-[#1F2C23] bg-[#101612]/80 text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/40 transition-all cursor-pointer"
          >
            {isLightMode ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full border border-[#1F2C23] bg-[#101612]/90 text-[#FAFAFA] hover:border-[#A3CB20]/60 hover:text-[#C7E660] hover:shadow-[0_0_15px_rgba(163,203,32,0.2)] transition-all cursor-pointer"
          >
            <span>Resume</span>
            <Download size={12} className="text-[#A3CB20]" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-1.5 rounded-lg border border-[#1F2C23] bg-[#101612] text-[#A3A3A3] hover:text-[#FAFAFA]"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#050907]/95 border-b border-[#1F2C23] px-6 py-6 space-y-4 backdrop-blur-xl">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name.toLowerCase();
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm py-1.5 flex items-center justify-between ${isActive ? 'text-[#C7E660] font-semibold' : 'text-[#A3A3A3]'
                    }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C7E660]" />}
                </a>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-[#1F2C23] flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-mono font-medium rounded-full bg-[#101612] border border-[#A3CB20]/50 text-[#C7E660] hover:bg-[#16201a] transition-colors"
            >
              <span>Download CV</span>
              <Download size={12} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
