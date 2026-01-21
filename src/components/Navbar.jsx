import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Governance', href: '#governance' },
    { name: 'Intelligence', href: '#intelligence' },
    { name: 'Process', href: '#process' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${scrolled
        ? 'py-3 sm:py-4 bg-white/80 backdrop-blur-xl border-b border-black/5'
        : 'py-6 sm:py-8 lg:py-10 bg-transparent'
        }`}
    >
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center cursor-pointer">
          <img
            src="/inflow-logo.png"
            alt="InFlow Logo"
            className="h-8 sm:h-10 lg:h-12 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-[#15C0A1] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <button className="px-6 xl:px-8 py-3 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#15C0A1] transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-white z-50 slide-in">
          <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-2xl font-black uppercase tracking-wider hover:text-[#15C0A1] transition-colors fade-in-up stagger-${index + 1}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button
              className="mt-8 px-8 py-4 bg-black text-white text-sm font-black uppercase tracking-widest hover:bg-[#15C0A1] transition-all fade-in-up stagger-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
