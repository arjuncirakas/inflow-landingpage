import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, Send } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Construct mailto link
    const subject = encodeURIComponent(`Inquiry from ${data.name}: ${data.subject}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );

    window.location.href = `mailto:techsupport@ahimsa.global?subject=${subject}&body=${body}`;
    setIsModalOpen(false);
  };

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
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 xl:px-8 py-3 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#15C0A1] transition-all duration-300"
          >
            Contact Us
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
              onClick={() => {
                setMobileMenuOpen(false);
                setIsModalOpen(true);
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-5 force-cursor-auto">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white w-full max-w-lg p-6 sm:p-8 lg:p-10 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">Get in Touch</h3>
            <p className="text-sm text-black/50 font-medium mb-8">We'll get back to you regarding your inquiry.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest opacity-40 block mb-2">Name</label>
                <input
                  required
                  name="name"
                  type="text"
                  className="w-full bg-zinc-50 border border-black/10 p-3 text-sm font-medium focus:outline-none focus:border-[#15C0A1] transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest opacity-40 block mb-2">Email</label>
                <input
                  required
                  name="email"
                  type="email"
                  className="w-full bg-zinc-50 border border-black/10 p-3 text-sm font-medium focus:outline-none focus:border-[#15C0A1] transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest opacity-40 block mb-2">Subject</label>
                <select
                  name="subject"
                  className="w-full bg-zinc-50 border border-black/10 p-3 text-sm font-medium focus:outline-none focus:border-[#15C0A1] transition-colors"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Enterprise Integration">Enterprise Integration</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest opacity-40 block mb-2">Message</label>
                <textarea
                  required
                  name="message"
                  rows="4"
                  className="w-full bg-zinc-50 border border-black/10 p-3 text-sm font-medium focus:outline-none focus:border-[#15C0A1] transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button type="submit" className="btn-action w-full justify-center mt-4">
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </nav>
  );
};

export default Navbar;
