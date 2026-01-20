import { Terminal as TerminalIcon, X, Minus, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function Terminal() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('terminal');

  const tabs = [
    { id: 'terminal', label: 'Terminal', badge: null },
    { id: 'output', label: 'Output', badge: null },
    { id: 'debug', label: 'Debug', badge: null },
    { id: 'problems', label: 'Problems', badge: 0 },
  ];

  const terminalOutput = [
    { type: 'timestamp', time: '14:32:01', text: '> npm run dev', color: 'text-slate-300' },
    { type: 'timestamp', time: '14:32:02', text: '✓ Starting development server...', color: 'text-emerald-400' },
    { type: 'timestamp', time: '14:32:03', text: '✓ Compiled successfully!', color: 'text-emerald-400' },
    { type: 'info', text: '' },
    { type: 'timestamp', time: '14:32:04', text: 'VITE v5.0.0  ready in 432 ms', color: 'text-slate-300' },
    { type: 'timestamp', time: '14:32:04', text: '➜  Local:   http://localhost:5173/', color: 'text-emerald-400' },
    { type: 'timestamp', time: '14:32:04', text: '➜  Network: use --host to expose', color: 'text-emerald-400' },
    { type: 'info', text: '' },
    { type: 'timestamp', time: '14:32:05', text: '⚡ PARAM System Ready', color: 'text-[#a3e635]' },
    { type: 'timestamp', time: '14:32:05', text: '✓ All modules loaded successfully', color: 'text-emerald-400' },
  ];

  if (isCollapsed) {
    return (
      <div className="h-10 bg-[#050505] border-t border-white/10 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
            Terminal
          </span>
        </div>
        <button
          onClick={() => setIsCollapsed(false)}
          className="p-1 hover:bg-white/5 rounded"
        >
          <ChevronUp className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-64 bg-[#050505] border-t border-white/10 flex flex-col">
      {/* Header */}
      <div className="h-10 flex items-center justify-between px-2 border-b border-white/10">
        <div className="flex items-center gap-1" style={{ fontFamily: 'Inter, sans-serif' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-sm rounded-lg flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? 'bg-white/10 text-white shadow-[0_0_12px_rgba(37,99,235,0.3)]'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              {tab.label}
              {tab.badge !== null && (
                <span className="bg-slate-700 text-xs px-1.5 py-0.5 rounded">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 hover:bg-white/5 rounded"
          >
            <Minus className="w-4 h-4 text-slate-400" />
          </button>
          <button className="p-1.5 hover:bg-white/5 rounded">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-1 overflow-auto px-4 py-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        {terminalOutput.map((line, index) => (
          <div key={index} className="text-sm leading-6 flex gap-3">
            {line.type === 'timestamp' && (
              <span className="text-emerald-500 opacity-60 select-none">[{line.time}]</span>
            )}
            <span className={line.color || 'text-slate-300'}>
              {line.text}
            </span>
          </div>
        ))}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-emerald-400">$</span>
          <div className="w-2 h-4 bg-[#a3e635] animate-pulse shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
        </div>
      </div>

      {/* System Status Bar */}
      <div className="h-6 bg-[#0a0a0a] border-t border-white/10 flex items-center justify-between px-4 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
            <span className="text-emerald-400 font-semibold">System Optimal</span>
          </div>
          <span className="text-slate-500">Build: 0 errors, 0 warnings</span>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <span>Ln 14, Col 32</span>
          <span>UTF-8</span>
          <span>TypeScript</span>
        </div>
      </div>
    </div>
  );
}