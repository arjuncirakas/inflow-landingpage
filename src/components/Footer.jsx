import { useState } from 'react';
import { Mail, ArrowUpRight, X, Send } from 'lucide-react';

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const socialLinks = ['LinkedIn', 'Twitter', 'Platform'];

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

  return (
    <footer id="contact" className="pt-20 sm:pt-28 lg:pt-40 pb-12 sm:pb-16 lg:pb-20 bg-zinc-50 px-5 border-t border-black/5 relative">
      <div className="container">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20 sm:mb-28 lg:mb-40">
          {/* Left - CTA */}
          <div className="lg:col-span-8">
            <h2 className="text-[12vw] sm:text-[10vw] font-black uppercase tracking-tighter leading-[0.85] mb-8 sm:mb-12">
              Start Your
              <br />
              Evolution.
            </h2>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-action"
              >
                Contact Us <Mail size={18} />
              </button>
              <div
                onClick={() => setIsModalOpen(true)}
                className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer"
              >
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
          </div>

          {/* Right - Info */}
          <div className="lg:col-span-4 flex flex-col justify-end gap-8 sm:gap-12 lg:text-right">
            <div className="space-y-2">
              <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-30">
                Regional Standards
              </p>
              <p className="text-lg sm:text-xl font-black italic">
                INR (₹) • Hindi • English • Portuguese
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 sm:pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-30 text-center sm:text-left">
            <span>© 2026 InFlow Operational Framework</span>
            <span className="hidden sm:block w-1 h-1 bg-black/10 rounded-full"></span>
            <span>Security • Speed • Accessibility</span>
          </div>
          <div className="flex gap-6 sm:gap-10">
            {socialLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-[#15C0A1] transition-colors opacity-40 hover:opacity-100"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {isModalOpen && (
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
        </div>
      )}
    </footer>
  );
};

export default Footer;
