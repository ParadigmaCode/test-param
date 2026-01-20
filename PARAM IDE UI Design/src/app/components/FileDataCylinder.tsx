import { motion } from 'motion/react';
import { Edit3, Trash2, RefreshCw, FileCode, FileJson } from 'lucide-react';
import { useState } from 'react';

interface FileDataCylinderProps {
  fileName: string;
  fileExtension: string;
  fileSize: number;
  lines: number;
  author: string;
  lastModified: string;
  completion: number; // 0-100
}

export function FileDataCylinder({
  fileName,
  fileExtension,
  fileSize,
  lines,
  author,
  lastModified,
  completion,
}: FileDataCylinderProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getFileIcon = () => {
    switch (fileExtension) {
      case 'ts':
      case 'tsx':
        return <FileCode className="w-6 h-6 text-[#2563eb]" />;
      case 'json':
        return <FileJson className="w-6 h-6 text-amber-400" />;
      default:
        return <FileCode className="w-6 h-6 text-cyan-400" />;
    }
  };

  // Generate random particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
    x: Math.random() * 100 - 50,
    scale: 0.5 + Math.random() * 0.5,
  }));

  // Code preview lines
  const codeLines = [
    'import { Engine }',
    'class ParamSystem',
    'async initialize()',
    'this.logger.info',
    'await engine.start',
  ];

  return (
    <div className="relative flex items-center justify-center py-16">
      <motion.div
        className="relative"
        style={{ perspective: '1000px' }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        animate={{ rotateY: isHovered ? 360 : 0 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {/* Cylinder Container */}
        <div className="relative w-64 h-96" style={{ transformStyle: 'preserve-3d' }}>
          {/* Top Cap - Neon Ring */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-16"
            style={{ transformStyle: 'preserve-3d' }}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: [90, 85, 90] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full border-4 border-[#2563eb] shadow-[0_0_30px_#2563eb,inset_0_0_20px_#2563eb] bg-gradient-to-b from-cyan-500/20 to-transparent" />
            
            {/* Inner ring */}
            <div className="absolute inset-4 rounded-full border-2 border-cyan-400/50 shadow-[0_0_15px_cyan] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center">
              {getFileIcon()}
              <span className="ml-2 text-white font-semibold text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                .{fileExtension}
              </span>
            </div>
          </motion.div>

          {/* Cylinder Body - Frosted Glass */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-80 rounded-3xl bg-gradient-to-b from-slate-800/30 via-slate-900/40 to-slate-800/30 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(37,99,235,0.3),inset_0_0_60px_rgba(37,99,235,0.1)] overflow-hidden">
            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden">
              {particles.map((particle) => (
                <motion.div
                  key={particle.id}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_4px_cyan]"
                  style={{ left: `${50 + particle.x}%` }}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{
                    y: '-100%',
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              ))}
            </div>

            {/* Scrolling Code Preview */}
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40">
              <motion.div
                className="space-y-4"
                initial={{ y: 0 }}
                animate={{ y: -200 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                {[...codeLines, ...codeLines].map((line, i) => (
                  <div
                    key={i}
                    className="text-xs text-cyan-300 whitespace-nowrap font-mono px-4"
                  >
                    {line}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Segment Dividers */}
            <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

            {/* Status - Circular Progress Bar */}
            <div className="absolute top-[15%] left-0 right-0 flex justify-center">
              <svg className="w-24 h-24 -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.2)"
                  strokeWidth="4"
                />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - completion / 100) }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xs font-semibold">{completion}%</span>
              </div>
            </div>
          </div>

          {/* Metadata - Orbiting Labels */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-80 h-80"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateZ: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            {/* Date Label */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-cyan-400/30 rounded-lg px-3 py-1.5 shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}
            >
              <div className="text-xs text-cyan-400 font-semibold">Modified</div>
              <div className="text-xs text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {lastModified}
              </div>
            </motion.div>

            {/* Lines Label */}
            <motion.div
              className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-[#2563eb]/30 rounded-lg px-3 py-1.5 shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(37, 99, 235, 0.5)' }}
            >
              <div className="text-xs text-[#2563eb] font-semibold">Lines</div>
              <div className="text-xs text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {lines.toLocaleString()}
              </div>
            </motion.div>

            {/* Author Label */}
            <motion.div
              className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-purple-400/30 rounded-lg px-3 py-1.5 shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}
            >
              <div className="text-xs text-purple-400 font-semibold">Author</div>
              <div className="text-xs text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {author}
              </div>
            </motion.div>

            {/* Size Label */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-emerald-400/30 rounded-lg px-3 py-1.5 shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(52, 211, 153, 0.5)' }}
            >
              <div className="text-xs text-emerald-400 font-semibold">Size</div>
              <div className="text-xs text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {(fileSize / 1024).toFixed(1)} KB
              </div>
            </motion.div>
          </motion.div>

          {/* Actions - Holographic Buttons */}
          <div className="absolute -right-32 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            <motion.button
              className="group relative w-16 h-16 bg-gradient-to-br from-[#2563eb]/20 to-cyan-500/20 backdrop-blur-xl border border-[#2563eb]/50 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(37, 99, 235, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#2563eb] to-cyan-500 opacity-0 group-hover:opacity-20"
                initial={false}
              />
              <Edit3 className="w-6 h-6 text-[#2563eb] group-hover:text-cyan-400 transition-colors relative z-10" />
              <span className="absolute -bottom-8 text-xs text-slate-400 whitespace-nowrap">Edit</span>
            </motion.button>

            <motion.button
              className="group relative w-16 h-16 bg-gradient-to-br from-rose-500/20 to-pink-500/20 backdrop-blur-xl border border-rose-500/50 rounded-xl shadow-[0_0_20px_rgba(244,63,94,0.3)] flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(244, 63, 94, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-500 opacity-0 group-hover:opacity-20"
                initial={false}
              />
              <Trash2 className="w-6 h-6 text-rose-500 group-hover:text-pink-400 transition-colors relative z-10" />
              <span className="absolute -bottom-8 text-xs text-slate-400 whitespace-nowrap">Delete</span>
            </motion.button>

            <motion.button
              className="group relative w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-green-500/20 backdrop-blur-xl border border-emerald-500/50 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(16, 185, 129, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-500 opacity-0 group-hover:opacity-20"
                initial={false}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="relative z-10"
              >
                <RefreshCw className="w-6 h-6 text-emerald-500 group-hover:text-green-400 transition-colors" />
              </motion.div>
              <span className="absolute -bottom-8 text-xs text-slate-400 whitespace-nowrap">Sync</span>
            </motion.button>
          </div>
        </div>

        {/* File Name Label */}
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-white font-semibold text-lg mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
            {fileName}
          </div>
          <div className="text-cyan-400 text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            PARAM Data Cylinder
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
