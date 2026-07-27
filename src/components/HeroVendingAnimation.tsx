export default function HeroVendingAnimation() {
  return (
    <div className="relative w-full max-w-sm mx-auto h-[500px] flex items-center justify-center perspective-1000">
      <div className="w-64 h-[400px] bg-brand-graphite rounded-xl p-4 shadow-2xl relative border border-white/10 flex flex-col z-10 group transform transition-transform duration-700 hover:rotate-y-12">
        {/* Machine header */}
        <div className="h-12 bg-black/40 rounded-lg mb-4 flex items-center justify-between px-4 border border-white/5">
          <div className="text-brand-cyan font-bold text-xs tracking-widest">未来</div>
          <div className="flex space-x-1">
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-brand-yellow"></div>
          </div>
        </div>

        {/* Display / Products */}
        <div className="flex-grow bg-[#1a2530] rounded-lg p-3 grid grid-cols-3 gap-2 overflow-hidden border border-white/5 shadow-inner">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="relative group/slot">
              <div className="w-full h-16 bg-white/5 rounded flex flex-col items-center justify-center p-1 border border-white/5 transition-colors group-hover/slot:border-brand-cyan/50 group-hover/slot:bg-white/10">
                <div className="w-6 h-8 bg-gradient-to-b from-brand-white to-gray-300 rounded-sm shadow-sm"></div>
                <div className="w-4 h-1 bg-brand-cyan/20 mt-2 rounded"></div>
              </div>
              {/* Highlight effect */}
              {i === 4 && (
                <div className="absolute inset-0 border-2 border-brand-cyan rounded animate-pulse shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              )}
            </div>
          ))}
        </div>

        {/* Control Panel / Payment */}
        <div className="h-24 mt-4 bg-[#111922] rounded-lg p-3 flex justify-between items-center border border-white/5">
          <div className="w-16 h-12 bg-black rounded flex items-center justify-center relative overflow-hidden border border-brand-cyan/30">
            <div className="absolute top-0 w-full h-[1px] bg-brand-cyan/50 animate-[dispense_2s_ease-in-out_infinite]"></div>
            <span className="text-[10px] text-brand-cyan font-mono">スキャン</span>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
            <div className="w-6 h-1 bg-brand-red rounded-full"></div>
          </div>
        </div>

        {/* Dispense slot */}
        <div className="h-16 mt-4 bg-black rounded-lg border-2 border-gray-800 relative overflow-hidden">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-b from-brand-white to-gray-400 rounded-sm opacity-0 animate-dispense shadow-lg"></div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-cyan/20 rounded-full blur-3xl -z-10"></div>
      
      {/* Floating UI Card */}
      <div className="absolute -right-8 top-1/4 glass-card bg-white/90 p-3 rounded-lg shadow-xl text-xs font-bold text-brand-navy z-20 animate-fade-in-up border border-brand-cyan/20 hidden md:block">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>在庫: 100%</span>
        </div>
        <div className="mt-1 text-gray-500 font-normal">稼働状況 正常</div>
      </div>
      
      <div className="absolute -left-12 bottom-1/4 glass-card bg-brand-navy/90 p-3 rounded-lg shadow-xl text-xs font-bold text-white z-20 animate-fade-in-up border border-white/10 hidden md:block" style={{ animationDelay: '0.3s' }}>
        <div className="flex items-center space-x-2 text-brand-cyan">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>キャッシュレス決済完了</span>
        </div>
      </div>
    </div>
  );
}
