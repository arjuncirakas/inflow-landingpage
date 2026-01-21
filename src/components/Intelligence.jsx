import { Target } from 'lucide-react';

const Intelligence = () => {
    return (
        <section
            id="intelligence"
            className="py-20 sm:py-28 lg:py-40 bg-black text-white px-5"
        >
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    {/* Left - Burnout Risk Card */}
                    <div className="reveal order-2 lg:order-1">
                        <div className="p-8 sm:p-10 lg:p-12 border border-white/10 rounded-sm relative overflow-hidden">
                            <div className="absolute top-8 sm:top-10 right-8 sm:right-10 opacity-20">
                                <Target className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.5em] text-white/30 mb-8 sm:mb-10 lg:mb-12">
                                Burnout Risk Monitor
                            </h4>
                            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                                <p className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#15C0A1]">
                                    LOW
                                </p>
                                <div className="sm:text-right pb-2 sm:pb-4">
                                    <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-40 mb-2">
                                        Efficiency Score
                                    </p>
                                    <p className="text-3xl sm:text-4xl font-black">75%</p>
                                </div>
                            </div>
                            <div className="mt-8 sm:mt-10 lg:mt-12 h-1 w-full bg-white/5 overflow-hidden">
                                <div className="h-full bg-[#15C0A1] w-[20%] transition-all duration-1000"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div className="reveal order-1 lg:order-2">
                        <span className="text-[#15C0A1] font-black text-[9px] sm:text-[10px] uppercase tracking-[0.5em] block mb-6 sm:mb-8">
                            Data Intelligence
                        </span>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none mb-8 sm:mb-10">
                            Human
                            <br />
                            Intelligence.
                        </h2>
                        <p className="text-lg sm:text-xl text-white/40 font-medium leading-relaxed mb-8 sm:mb-10 lg:mb-12">
                            Beyond simple lists—context-aware assignments and tracking.
                            Data-driven insights into team health and vertical efficiency.
                        </p>
                        <div className="grid grid-cols-2 gap-6 sm:gap-10">
                            <div>
                                <p className="text-3xl sm:text-4xl font-black">90%</p>
                                <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-30">
                                    Quality Score
                                </p>
                            </div>
                            <div>
                                <p className="text-3xl sm:text-4xl font-black">60%</p>
                                <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-30">
                                    Workload Capacity
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Intelligence;
