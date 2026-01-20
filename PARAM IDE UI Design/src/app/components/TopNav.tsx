import { Search, Zap, GitBranch, Activity, User, Cpu, HardDrive } from 'lucide-react';

export function TopNav() {
  return (
    <div className="h-12 bg-[#050505] border-b border-white/10 flex items-center px-4 gap-4">
      {/* Left: Branding with 3D Zap Icon */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Zap 
            className="w-6 h-6 text-[#2563eb] drop-shadow-[0_0_12px_rgba(37,99,235,0.8)]" 
            fill="#2563eb" 
            style={{ 
              filter: 'drop-shadow(0 2px 4px rgba(37,99,235,0.6)) drop-shadow(0 0 8px rgba(37,99,235,0.4))',
              transform: 'perspective(500px) rotateY(-15deg) rotateX(5deg)'
            }}
          />
          <div className="absolute inset-0 blur-md opacity-50">
            <Zap className="w-6 h-6 text-[#2563eb]" fill="#2563eb" />
          </div>
        </div>
        <span 
          className="font-bold text-white tracking-wider text-lg" 
          style={{ 
            fontFamily: 'Inter, sans-serif',
            textShadow: '0 0 20px rgba(37,99,235,0.5)'
          }}
        >
          PARAM
        </span>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search files, commands... (Ctrl+K)"
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-1.5 text-sm text-slate-300 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#2563eb] focus:border-[#2563eb] backdrop-blur-xl"
            style={{ fontFamily: 'Inter, sans-serif' }}
          />
        </div>
      </div>

      {/* Right: System Vitals */}
      <div className="flex items-center gap-4 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* CPU */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg backdrop-blur-xl">
          <Cpu className="w-3.5 h-3.5 text-[#a3e635]" />
          <span className="text-[#a3e635] font-semibold">CPU:</span>
          <span className="text-white">12%</span>
        </div>
        
        {/* Memory */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg backdrop-blur-xl">
          <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-cyan-400 font-semibold">MEM:</span>
          <span className="text-white">1.2GB</span>
        </div>
        
        <div className="flex items-center gap-1.5 text-emerald-400 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg backdrop-blur-xl">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="font-semibold">Synced</span>
        </div>
        
        <div className="flex items-center gap-1.5 text-slate-400 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg backdrop-blur-xl">
          <GitBranch className="w-4 h-4" />
          <span>main</span>
        </div>
        
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563eb] to-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)]">
          <User className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>
  );
}