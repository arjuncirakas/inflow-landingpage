
import React, { useEffect, useState } from 'react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  ArrowRight, 
  Shield, 
  Activity, 
  Layers, 
  BarChart3, 
  Users, 
  Globe, 
  Zap,
  CreditCard,
  Target,
  ChevronDown
} from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${scrolled ? 'py-4 bg-white/80 backdrop-blur-xl border-b border-black/5' : 'py-10 bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-sm group-hover:bg-[#00d2c1] transition-colors">
            <Layers size={18} />
          </div>
          <span className="text-2xl font-black uppercase tracking-tighter">InFlow</span>
        </div>
        <div className="hidden lg:flex items-center gap-12">
          {['Ecosystem', 'Governance', 'Intelligence'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-[#00d2c1] transition-colors">
              {link}
            </a>
          ))}
          <button className="px-8 py-3 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#00d2c1] transition-all">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => (
  <section id="ecosystem" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00d2c1]/5 -z-10 blur-[120px]"></div>
    <div className="container mx-auto">
      <div className="reveal active">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span className="px-3 py-1 bg-[#00d2c1] text-white text-[9px] font-black uppercase tracking-widest">Version 1.0</span>
          <span className="text-black/30 text-[9px] font-black uppercase tracking-[0.6em]">Construction Operational Ecosystem</span>
        </div>
        <h1 className="text-[12vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase mb-6">
          InFlow<br />
          <span className="text-outline">Intelligent</span><br />
          Framework for<br />
          Logically <span className="text-[#00d2c1]">Organised Work.</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mt-16 pt-12 border-t border-black/10">
          <div className="md:col-span-5">
            <p className="text-xl md:text-2xl font-medium text-black/50 leading-tight">
              A high-precision framework unifying fragmented construction workflows into a single intelligent interface. From chaos to total control.
            </p>
          </div>
          <div className="md:col-span-7 flex flex-col items-start md:items-end justify-between">
            <div className="flex gap-4 mb-8 md:mb-0">
              <button className="btn-action">
                System Overview <ArrowRight size={18} />
              </button>
            </div>
            <div className="flex gap-16">
              <div>
                <p className="text-3xl font-black">12</p>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Task Velocity</p>
              </div>
              <div>
                <p className="text-3xl font-black">₹2.93M</p>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Financial Scope</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block opacity-20">
      <ChevronDown size={32} className="animate-bounce" />
    </div>
  </section>
);

const Features: React.FC = () => (
  <section className="py-40 bg-zinc-50 px-6 md:px-12">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5 reveal">
        {[
          { 
            title: "Comprehensive Control", 
            desc: "From single tasks to complex, multi-department workflows. Integrated across Admin, Construction, Engineering, and Safety.", 
            icon: <Shield className="text-[#00d2c1]" size={40} /> 
          },
          { 
            title: "Financial Clarity", 
            desc: "Real-time visibility into allocations (₹2.9M+) and expenses. Dual view governance for personal and audit compliance.", 
            icon: <CreditCard className="text-[#00d2c1]" size={40} /> 
          },
          { 
            title: "Human-Centric Design", 
            desc: "Burnout analytics protect team health while ensuring efficient delivery through data-driven performance insights.", 
            icon: <Activity className="text-[#00d2c1]" size={40} /> 
          }
        ].map((f, i) => (
          <div key={i} className="bg-white p-12 md:p-16 hover:bg-black hover:text-white transition-all duration-700 group">
            <div className="mb-12 group-hover:scale-110 transition-transform duration-500">{f.icon}</div>
            <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">{f.title}</h3>
            <p className="text-black/40 group-hover:text-white/40 text-lg font-medium leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinanceGovernance: React.FC = () => (
  <section id="governance" className="py-40 px-6 md:px-12 bg-white overflow-hidden">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-5 reveal">
          <span className="text-[#00d2c1] font-black text-[10px] uppercase tracking-[0.5em] block mb-8">Financial Control</span>
          <h2 className="text-7xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-10 italic">Audit<br />Transparency.</h2>
          <div className="space-y-8">
            <div className="flex gap-8 items-end">
              <p className="text-8xl font-black tracking-tighter">27</p>
              <p className="text-xs font-bold uppercase tracking-widest text-black/40 pb-4">Total Transactions<br />Processed in v1.0</p>
            </div>
            <p className="text-xl text-black/40 font-medium leading-tight">Managing ₹2,933,718.00 in available balance across Petty Cash and Operations funds with real-time posting.</p>
          </div>
        </div>
        <div className="lg:col-span-7 reveal">
          <div className="glass-card p-8 md:p-12 shadow-2xl shadow-teal-500/10">
            <div className="flex justify-between items-center mb-10 border-b border-black/5 pb-6">
              <span className="text-[10px] font-black uppercase tracking-widest">Active Transactions Log</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#00d2c1]">Live (Post-Audit)</span>
            </div>
            <div className="space-y-4">
              {[
                { name: "Petty Cash Fund A", amount: "₹50,000", status: "POSTED" },
                { name: "Operations Fund", amount: "₹12,500", status: "POSTED" },
                { name: "Petty Cash Fund B", amount: "₹3,250", status: "POSTED" },
                { name: "Operations Fund", amount: "₹8,750", status: "POSTED" }
              ].map((tx, i) => (
                <div key={i} className="flex justify-between items-center p-6 bg-zinc-50 rounded-sm hover:bg-[#00d2c1] hover:text-white transition-colors cursor-pointer group">
                  <div>
                    <p className="text-[9px] font-bold uppercase opacity-30 group-hover:opacity-60">2023-10-25</p>
                    <p className="text-lg font-black uppercase tracking-tight">{tx.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black">{tx.amount}</p>
                    <p className="text-[9px] font-black uppercase text-[#00d2c1] group-hover:text-white">{tx.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Intelligence: React.FC = () => (
  <section id="intelligence" className="py-40 bg-black text-white px-6 md:px-12">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="reveal">
          <div className="p-12 border border-white/10 rounded-sm relative overflow-hidden">
             <div className="absolute top-10 right-10 opacity-20"><Target size={40} /></div>
             <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 mb-12">Burnout Risk Monitor</h4>
             <div className="flex items-end justify-between">
                <p className="text-9xl font-black tracking-tighter text-[#00d2c1]">LOW</p>
                <div className="text-right pb-4">
                   <p className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-2">Efficiency Score</p>
                   <p className="text-4xl font-black">75%</p>
                </div>
             </div>
             <div className="mt-12 h-1 w-full bg-white/5 overflow-hidden">
                <div className="h-full bg-[#00d2c1] w-[20%] transition-all duration-1000"></div>
             </div>
          </div>
        </div>
        <div className="reveal">
           <span className="text-[#00d2c1] font-black text-[10px] uppercase tracking-[0.5em] block mb-8">Data Intelligence</span>
           <h2 className="text-7xl font-black uppercase tracking-tighter leading-none mb-10">Human <br /> Intelligence.</h2>
           <p className="text-xl text-white/40 font-medium leading-relaxed mb-12">
             Beyond simple lists—context-aware assignments and tracking. Data-driven insights into team health and vertical efficiency.
           </p>
           <div className="grid grid-cols-2 gap-10">
              <div>
                 <p className="text-4xl font-black">90%</p>
                 <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Quality Score</p>
              </div>
              <div>
                 <p className="text-4xl font-black">60%</p>
                 <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Workload Capacity</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const ProcessSteps: React.FC = () => (
  <section className="py-40 bg-white px-6 md:px-12">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 reveal">
        <h2 className="text-[8vw] font-black uppercase tracking-tighter leading-none">The Flow.</h2>
        <p className="text-xl font-medium text-black/30 max-w-xs md:text-right pb-2 italic">Optimising the InFlow operational experience cycle.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 reveal">
        {[
          { step: "01", title: "Morning Review", desc: "Check Dashboard for critical tasks & staff duty." },
          { step: "02", title: "Execution", desc: "Utilise Tasks for daily work & automated workflows." },
          { step: "03", title: "Governance", desc: "Allocate via Petty Cash & track spending live." },
          { step: "04", title: "Oversight", desc: "Monitor external vendors via Service Requests." },
          { step: "05", title: "Health Check", desc: "Review Analytics to mitigate burnout & track efficiency." }
        ].map((s, i) => (
          <div key={i} className="space-y-6">
            <span className="text-4xl font-black text-[#00d2c1]/20 group-hover:text-[#00d2c1] transition-colors">{s.step}</span>
            <div className="space-y-2">
              <h5 className="text-xl font-black uppercase tracking-tight">{s.title}</h5>
              <p className="text-sm font-medium text-black/40 leading-snug">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="pt-40 pb-20 bg-zinc-50 px-6 md:px-12 border-t border-black/5">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-40">
        <div className="lg:col-span-8">
           <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-[0.8] mb-12">
             Start Your <br /> Evolution.
           </h2>
           <div className="flex flex-wrap gap-4">
              <button className="btn-action">Deploy Ecosystem <Zap size={18} /></button>
              <div className="w-16 h-16 border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer">
                <ArrowUpRight size={24} />
              </div>
           </div>
        </div>
        <div className="lg:col-span-4 flex flex-col justify-end gap-12 text-right">
           <div className="space-y-2">
              <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Identity</p>
              <p className="text-xl font-black italic">InFlow Ecosystem v1.0</p>
           </div>
           <div className="space-y-2">
              <p className="text-[9px] font-black uppercase tracking-widest opacity-30">Regional Standards</p>
              <p className="text-xl font-black italic">INR (₹) • Hindi • English • Portuguese</p>
           </div>
        </div>
      </div>
      <div className="pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-8">
         <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest opacity-30">
            <span>© 2026 InFlow Operational Framework</span>
            <span className="w-1 h-1 bg-black/10 rounded-full"></span>
            <span>Security • Speed • Accessibility</span>
         </div>
         <div className="flex gap-10">
            {['LinkedIn', 'Twitter', 'Platform'].map(link => (
              <a key={link} href="#" className="text-[9px] font-black uppercase tracking-[0.2em] hover:text-[#00d2c1] transition-colors opacity-40">{link}</a>
            ))}
         </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  useEffect(() => {
    const handleReveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleReveal);
    handleReveal();
    return () => window.removeEventListener('scroll', handleReveal);
  }, []);

  return (
    <div className="bg-white selection:bg-[#00d2c1] selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <FinanceGovernance />
      <Intelligence />
      <ProcessSteps />
      <Footer />
    </div>
  );
};

export default App;
