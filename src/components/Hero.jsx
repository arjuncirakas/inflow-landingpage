import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="ecosystem"
      className="relative min-h-screen flex flex-col justify-center px-5 overflow-hidden pt-24 sm:pt-28 lg:pt-0"
    >
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-full sm:w-3/4 lg:w-1/2 h-full bg-[#15C0A1]/5 -z-10 blur-[120px]"></div>

      <div className="container">
        <div className="reveal active">
          {/* Main Title */}
          <h1 className="text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase mb-6">
            <span className="text-outline">Intelligent</span>
            <br />
            <span className="text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[6vw]">
              Framework for
            </span>
            <br />
            <span className="text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[6vw]">
              Logically{' '}
              <span className="text-[#15C0A1]">Organised Work.</span>
            </span>
          </h1>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10 sm:mt-12 lg:mt-16 pt-8 sm:pt-10 lg:pt-12 border-t border-black/10">
            {/* Description */}
            <div className="lg:col-span-5">
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-black/50 leading-tight">
                A high-precision framework unifying fragmented construction
                workflows into a single intelligent interface. From chaos to
                total control.
              </p>
            </div>

            {/* CTA */}
            <div className="lg:col-span-7 flex flex-col items-start lg:items-end justify-between gap-8">
              <div className="flex gap-4">
                <button className="btn-action">
                  System Overview <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden md:block opacity-20">
        <ChevronDown size={32} className="animate-bounce-slow" />
      </div>
    </section>
  );
};

export default Hero;
