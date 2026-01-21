const stepsData = [
  {
    step: '01',
    title: 'Morning Review',
    desc: 'Check Dashboard for critical tasks & staff duty.',
  },
  {
    step: '02',
    title: 'Execution',
    desc: 'Utilise Tasks for daily work & automated workflows.',
  },
  {
    step: '03',
    title: 'Governance',
    desc: 'Allocate via Petty Cash & track spending live.',
  },
  {
    step: '04',
    title: 'Oversight',
    desc: 'Monitor external vendors via Service Requests.',
  },
  {
    step: '05',
    title: 'Health Check',
    desc: 'Review Analytics to mitigate burnout & track efficiency.',
  },
];

const ProcessSteps = () => {
  return (
    <section id="process" className="py-20 sm:py-28 lg:py-40 bg-white px-5">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 sm:mb-16 lg:mb-24 reveal">
          <h2 className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter leading-none">
            The Flow.
          </h2>
          <p className="text-lg sm:text-xl font-medium text-black/30 max-w-xs md:text-right pb-2 italic">
            Optimising the InFlow operational experience cycle.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 reveal">
          {stepsData.map((item, index) => (
            <div
              key={index}
              className="space-y-4 sm:space-y-6 group"
            >
              <span className="text-3xl sm:text-4xl font-black text-[#15C0A1]/20 group-hover:text-[#15C0A1] transition-colors duration-300">
                {item.step}
              </span>
              <div className="space-y-2">
                <h5 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                  {item.title}
                </h5>
                <p className="text-sm font-medium text-black/40 leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
