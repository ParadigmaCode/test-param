import { FileDataCylinder } from '@/app/components/FileDataCylinder';
import { X, Maximize2 } from 'lucide-react';

interface CylinderPanelProps {
  onClose?: () => void;
}

export function CylinderPanel({ onClose }: CylinderPanelProps) {
  return (
    <div className="w-[500px] bg-gradient-to-b from-[#0a0a0a] to-[#050505] backdrop-blur-xl border-l border-white/10 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-10 border-b border-white/10 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            FILE VISUALIZER
          </span>
          <div className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 hover:bg-white/5 rounded-xl">
            <Maximize2 className="w-4 h-4 text-slate-400" />
          </button>
          {onClose && (
            <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-xl">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <FileDataCylinder
          fileName="main.ts"
          fileExtension="ts"
          fileSize={24576}
          lines={245}
          author="@dev"
          lastModified="2m ago"
          completion={85}
        />

        {/* Info Section */}
        <div className="px-6 pb-6 space-y-4">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
              Cylinder Anatomy
            </h3>
            <div className="space-y-2 text-xs text-slate-300" style={{ fontFamily: 'Inter, sans-serif' }}>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-[#2563eb] mt-1" />
                <div>
                  <span className="text-cyan-400 font-semibold">Top Cap:</span> Glowing neon ring with file extension icon
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1" />
                <div>
                  <span className="text-cyan-400 font-semibold">Body:</span> Frosted glass with floating data particles
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1" />
                <div>
                  <span className="text-cyan-400 font-semibold">Segments:</span> Status, Metadata, and Actions layers
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#2563eb]/10 to-cyan-500/10 border border-[#2563eb]/30 rounded-xl p-3">
            <div className="text-xs text-slate-400 mb-1">System Status</div>
            <div className="text-sm text-white font-semibold">⚡ PARAM Visualizer Active</div>
          </div>
        </div>
      </div>
    </div>
  );
}