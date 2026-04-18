import { useState, useEffect } from 'react';
import { LayoutDashboard, LineChart, TrendingUp, Activity, Bitcoin, ShieldCheck } from 'lucide-react';
import BentoGrid from './BentoGrid';

export default function DashboardShell({ children }) {
      const [time, setTime] = useState(new Date());

      useEffect(() => {
            const timer = setInterval(() => setTime(new Date()), 1000);
            return () => clearInterval(timer);
      }, []);

      const formatTime = (date) => {
            return date.toLocaleTimeString('en-US', {
                  hour12: false,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
            });
      };

      return (
            <div className="grid min-h-screen lg:grid-cols-[280px_1fr] bg-carbon-bg text-carbon-text">
                  <nav className="hidden lg:flex flex-col bg-black/60 border-r border-white/5 p-8 sticky top-0 h-screen">
                        {/* Mainframe Status Section */}
                        <div className="mb-10">
                              <div className="flex items-center gap-2 mb-6">
                                    <div className="h-3 w-3 rounded-sm bg-carbon-blue shadow-[0_0_10px_rgba(0,209,255,0.6)]"></div>
                                    <p className="text-[11px] font-black uppercase tracking-[0.3em]">Mainframe</p>
                              </div>
                              <div className="space-y-6 border-l-2 border-white/5 ml-1.5 pl-4">
                                    <div className="relative">
                                          {/* Fixed positioning from -left-5.25 to -left-[21px] */}
                                          <div className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-carbon-blue shadow-[0_0_5px_rgba(0,209,255,0.5)]"></div>
                                          <p className="text-[10px] font-bold text-carbon-blue uppercase tracking-widest">Market Monitor</p>
                                          <p className="text-[9px] text-white/30 font-mono mt-1">Status: Active</p>
                                    </div>
                              </div>
                        </div>

                        {/* NAVIGATION BUTTONS */}
                        <div className="flex flex-col gap-3">
                              <button className="flex items-center gap-3 px-4 py-3 bg-carbon-blue/15 border border-carbon-blue/30 rounded-xl text-carbon-blue text-xs font-black uppercase tracking-wider shadow-[0_0_15px_rgba(0,209,255,0.1)] transition-all">
                                    <LayoutDashboard size={18} strokeWidth={2.5} />
                                    Dashboard
                              </button>

                              <button className="flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-xl text-white/20 hover:text-white/50 hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all cursor-not-allowed group">
                                    <LineChart size={18} className="opacity-40 group-hover:opacity-100" />
                                    Charts
                              </button>

                              <button className="flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-xl text-white/20 hover:text-white/50 hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all group">
                                    <Activity size={18} className="opacity-40 group-hover:opacity-100" />
                                    Watchlist
                              </button>

                              <button className="flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-xl text-white/20 hover:text-white/50 hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all group">
                                    <TrendingUp size={18} className="opacity-40 group-hover:opacity-100" />
                                    Stock
                              </button>

                              <button className="flex items-center gap-3 px-4 py-3 bg-transparent border border-transparent rounded-xl text-white/20 hover:text-white/50 hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all group">
                                    <Bitcoin size={18} className="opacity-40 group-hover:opacity-100" />
                                    Crypto
                              </button>
                        </div>

                        {/* Operator Profile: DeafGecko */}
                        {/* FIXED: bg-linear-to-br changed to bg-gradient-to-br */}
                        <div className="mt-auto p-5 bg-gradient-to-br from-carbon-blue/10 to-transparent rounded-2xl border border-carbon-blue/20">
                              <div className="flex items-center gap-3 mb-3">
                                    <div className="h-2 w-2 rounded-full bg-safe-positive animate-pulse shadow-[0_0_8px_#00ffc2]"></div>
                                    <p className="text-[10px] text-carbon-blue uppercase font-black tracking-tighter">Operator</p>
                              </div>
                              <p className="text-xl font-bold text-white tracking-tight">DeafGecko</p>
                              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mt-0.5">FrontEnd Dev</p>
                        </div>
                  </nav>

                  <div className="flex flex-col min-w-0">
                        <header className="h-20 bg-carbon-bg/60 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-10">
                              <h1 className="text-xl font-black uppercase text-white">Market Pulse <span className="text-carbon-blue">.</span></h1>
                              <div className="flex items-center gap-6">
                                    <div className="text-right">
                                          <p className="text-[7px] font-mono text-white/20 uppercase tracking-widest">Local_Time</p>
                                          <p className="text-xs font-mono text-carbon-blue font-bold">{formatTime(time)}</p>
                                    </div>
                                    <div className="text-xs font-mono text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded">v2.0.4_SECURE</div>
                              </div>
                        </header>
                        <main className="flex-1 p-10 overflow-y-auto bg-carbon-bg">
                              {children || <BentoGrid />}
                        </main>
                  </div>
            </div>
      );
}