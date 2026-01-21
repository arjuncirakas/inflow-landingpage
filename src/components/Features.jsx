import { Shield, CreditCard, Activity } from 'lucide-react';

const featuresData = [
  {
    title: 'Comprehensive Control',
    desc: 'From single tasks to complex, multi-department workflows. Integrated across Admin, Construction, Engineering, and Safety.',
    icon: Shield,
  },
  {
    title: 'Financial Clarity',
    desc: 'Real-time visibility into allocations (₹2.9M+) and expenses. Dual view governance for personal and audit compliance.',
    icon: CreditCard,
  },
  {
    title: 'Human-Centric Design',
    desc: 'Burnout analytics protect team health while ensuring efficient delivery through data-driven performance insights.',
    icon: Activity,
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-28 lg:py-40 bg-zinc-50 px-5">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5 reveal">
          {featuresData.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 sm:p-10 md:p-12 lg:p-16 hover:bg-black hover:text-white transition-all duration-700 group"
              >
                <div className="mb-8 sm:mb-10 lg:mb-12">
                  <IconComponent
                    className="text-[#15C0A1] w-8 h-8 sm:w-10 sm:h-10"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tighter mb-4 sm:mb-6">
                  {feature.title}
                </h3>
                <p className="text-black/40 group-hover:text-white/40 text-base sm:text-lg font-medium leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
