import { motion, AnimatePresence } from 'motion/react';
import { X, Edit3, Trash2, FileCode } from 'lucide-react';

interface HolographicContextMenuProps {
  isOpen: boolean;
  onClose: () => void;
  fileName: string;
  fileExtension: string;
  x?: number;
  y?: number;
}

export function HolographicContextMenu({
  isOpen,
  onClose,
  fileName,
  fileExtension,
  x = 0,
  y = 0,
}: HolographicContextMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Context Menu Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] bg-gradient-to-b from-[#0a0f1e] to-[#050911] backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_80px_rgba(163,230,53,0.2)] z-50 overflow-hidden"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-[#a3e635]" />
                <div>
                  <div className="text-white font-semibold">{fileName}</div>
                  <div className="text-xs text-slate-500 uppercase">FILE</div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* Architecture Title */}
            <div className="px-6 pt-8 pb-4">
              <div className="text-center">
                <div className="text-sm text-slate-400 tracking-[0.3em] uppercase mb-1">
                  ARCHITECTURE
                </div>
                <div className="text-slate-500 text-sm">File Statistics</div>
              </div>
            </div>

            {/* Cyber Lime Cylinder */}
            <div className="flex items-center justify-center py-8">
              <div className="relative" style={{ perspective: '1000px' }}>
                <motion.div
                  className="relative w-40 h-52"
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Top Ellipse */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-12">
                    <div
                      className="w-full h-full rounded-full bg-gradient-to-b from-[#a3e635] to-[#84cc16] shadow-[0_0_40px_rgba(163,230,53,0.6),inset_0_-4px_20px_rgba(0,0,0,0.3)]"
                      style={{
                        transform: 'rotateX(75deg)',
                      }}
                    />
                  </div>

                  {/* Cylinder Body */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-40 bg-gradient-to-r from-[#84cc16] via-[#a3e635] to-[#84cc16] shadow-[0_0_60px_rgba(163,230,53,0.5)] relative overflow-hidden">
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    {/* Shadow on left */}
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/20 to-transparent" />
                    {/* Highlight on right */}
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/10 to-transparent" />
                  </div>

                  {/* Bottom Ellipse */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-12">
                    <div
                      className="w-full h-full rounded-full bg-gradient-to-t from-[#65a30d] to-[#84cc16] shadow-[0_0_30px_rgba(163,230,53,0.4),inset_0_4px_15px_rgba(0,0,0,0.4)]"
                      style={{
                        transform: 'rotateX(75deg)',
                      }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* File Info Badge */}
            <div className="flex items-center justify-center gap-4 pb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#a3e635]/10 border border-[#a3e635]/30 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-[#a3e635] shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
                <span className="text-[#a3e635] font-semibold text-sm">JavaScript</span>
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
                <span className="text-white font-semibold text-sm">100%</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-6 pb-6 space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#2563eb]/10 hover:bg-[#2563eb]/20 border border-[#2563eb]/30 rounded-xl transition-all group">
                <div className="w-10 h-10 flex items-center justify-center bg-[#2563eb]/20 rounded-lg group-hover:bg-[#2563eb]/30">
                  <Edit3 className="w-5 h-5 text-[#2563eb]" />
                </div>
                <span className="text-white font-medium">Rename</span>
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-3 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-xl transition-all group">
                <div className="w-10 h-10 flex items-center justify-center bg-rose-500/20 rounded-lg group-hover:bg-rose-500/30">
                  <Trash2 className="w-5 h-5 text-rose-500" />
                </div>
                <span className="text-white font-medium">Delete</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
