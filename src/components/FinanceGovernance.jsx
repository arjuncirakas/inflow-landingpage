const transactionsData = [
  { name: 'Petty Cash Fund A', amount: '₹50,000', status: 'POSTED', date: '25/01/2025' },
  { name: 'Operations Fund', amount: '₹12,500', status: 'POSTED', date: '25/01/2025' },
  { name: 'Petty Cash Fund B', amount: '₹3,250', status: 'POSTED', date: '24/01/2025' },
  { name: 'Operations Fund', amount: '₹8,750', status: 'POSTED', date: '24/01/2025' },
];

const FinanceGovernance = () => {
  return (
    <section
      id="governance"
      className="py-20 sm:py-28 lg:py-40 px-5 bg-white"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start lg:items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 reveal">
            <span className="text-[#15C0A1] font-black text-[9px] sm:text-[10px] uppercase tracking-[0.5em] block mb-6 sm:mb-8">
              Financial Control
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-8 sm:mb-10 italic">
              Audit
              <br />
              Transparency.
            </h2>
            <div className="space-y-6 sm:space-y-8">
              <p className="text-base sm:text-lg lg:text-xl text-black/40 font-medium leading-relaxed max-w-lg">
                Complete oversight of available balance across Petty Cash
                and Operations funds with real-time posting and zero discrepancies.
              </p>
            </div>
          </div>

          {/* Right Content - Transaction Card */}
          <div className="lg:col-span-7 reveal w-full">
            <div className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl shadow-teal-500/10 rounded-sm w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-10 border-b border-black/5 pb-6 gap-3">
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest">
                  Active Transactions Log
                </span>
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#15C0A1]">
                  Live (Post-Audit)
                </span>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {transactionsData.map((tx, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 bg-zinc-50 rounded-sm hover:bg-[#15C0A1] hover:text-white transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 flex-1 w-full sm:w-auto">
                      <p className="text-[8px] sm:text-[9px] font-bold uppercase opacity-30 group-hover:opacity-60 mb-1">
                        {tx.date}
                      </p>
                      <p className="text-sm sm:text-base lg:text-lg font-black uppercase tracking-tight break-words">
                        {tx.name}
                      </p>
                    </div>
                    <div className="text-left sm:text-right w-full sm:w-auto flex-shrink-0">
                      <p className="text-sm sm:text-base lg:text-lg font-black mb-1">
                        {tx.amount}
                      </p>
                      <p className="text-[8px] sm:text-[9px] font-black uppercase text-[#15C0A1] group-hover:text-white">
                        {tx.status}
                      </p>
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
};

export default FinanceGovernance;
