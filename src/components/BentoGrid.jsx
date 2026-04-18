export default function BentoGrid() {
      const watchlist = [
            { ticker: 'Z9L', price: '0.84', change: '+12.4%', status: 'up' },
            { ticker: 'DGK', price: '1.22', change: '-2.1%', status: 'down' },
            { ticker: 'KRYP', price: '0.45', change: '+5.7%', status: 'up' }
      ];

      return (
            <section className="grid grid-cols-1 md:grid-cols-4 auto-rows-min gap-6">
                  <article className="md:col-span-3 md:row-span-2 bg-carbon-surface/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl relative group">
                        <div className="flex justify-between items-start mb-4">
                              <div>
                                    <h3 className="text-white/50 text-[10px] font-black uppercase tracking-[0.2em]">Analytics // Portfolio</h3>
                                    <p className="text-2xl font-bold text-white mt-1">Growth Index</p>
                              </div>
                              <div className="bg-black/40 px-3 py-1 rounded-full border border-carbon-blue/20 text-[9px] font-mono text-carbon-blue uppercase font-bold">Node_Active</div>
                        </div>
                        <div className="h-48 w-full mt-4 flex items-end justify-between gap-1.5 px-2 border-b border-white/10">
                              {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
                                    <div key={i} style={{ height: `${h}%` }} className="relative flex-1 bg-carbon-blue/10 border-t-2 border-carbon-blue/40 transition-all duration-300 hover:bg-carbon-blue/30 hover:border-carbon-blue cursor-crosshair group/bar">
                                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-carbon-blue text-black text-[10px] font-black py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none whitespace-nowrap z-10">VAL: {h}.00</div>
                                    </div>
                              ))}
                        </div>
                  </article>

                  <article className="md:col-span-1 md:row-span-2 bg-carbon-surface/90 rounded-2xl p-6 border-l-4 border-safe-alert flex flex-col justify-between">
                        <div>
                              <h3 className="text-white/40 text-[10px] font-black uppercase tracking-widest">Risk Factor</h3>
                              <p className="text-4xl font-black text-safe-alert mt-2">HIGH ⚠️</p>
                        </div>
                        <button className="w-full py-2.5 bg-safe-alert text-black text-[10px] font-black uppercase tracking-widest rounded-lg hover:brightness-110">Execute Mitigation</button>
                  </article>

                  <article className="md:col-span-2 bg-carbon-surface/80 rounded-2xl p-6 border border-white/10">
                        <h3 className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-6">Carbon Watchlist</h3>
                        <div className="space-y-3">
                              {watchlist.map((s) => (
                                    <div key={s.ticker} className="flex justify-between items-center p-3 rounded-xl bg-white/3 border border-white/5 hover:border-carbon-blue/30 transition-all group">
                                          <div className="flex flex-col">
                                                <span className="font-mono font-bold text-white text-base group-hover:text-carbon-blue">{s.ticker}</span>
                                                <span className="text-[9px] text-white/40 uppercase font-bold tracking-tighter">Verified_Asset</span>
                                          </div>
                                          <div className="flex gap-6 items-center">
                                                <span className="font-mono text-sm text-white/90 font-bold">${s.price}</span>
                                                <span className={`font-mono text-[10px] font-black px-3 py-1 rounded-full border ${s.status === 'up' ? 'text-safe-positive border-safe-positive/20 bg-safe-positive/5' : 'text-safe-alert border-safe-alert/20 bg-safe-alert/5'}`}>{s.status === 'up' ? '↑' : '↓'} {s.change}</span>
                                          </div>
                                    </div>
                              ))}
                        </div>
                  </article>

                  <article className="bg-carbon-surface/80 rounded-2xl p-6 border-l-4 border-safe-positive flex flex-col justify-center shadow-md">
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Net Daily ROI</p>
                        <p className="text-3xl font-black text-safe-positive tracking-tighter">+1.24% ↑</p>
                  </article>

                  <article className="bg-carbon-surface/80 rounded-2xl p-6 border border-white/10 flex flex-col justify-center shadow-md">
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Active Assets</p>
                        <p className="text-3xl font-black text-white tracking-tighter">12 <span className="text-[10px] text-white/30 font-bold uppercase ml-2">Nodes</span></p>
                  </article>
            </section>
      );
}