import { Search, ChevronRight, Command } from 'lucide-react';
import { useState, useEffect } from 'react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const commands = [
    { icon: '📁', label: 'Open File...', shortcut: 'Ctrl+O', category: 'File' },
    { icon: '🔍', label: 'Search in Files', shortcut: 'Ctrl+Shift+F', category: 'Search' },
    { icon: '⚙️', label: 'Settings', shortcut: 'Ctrl+,', category: 'Preferences' },
    { icon: '🎨', label: 'Change Theme', shortcut: '', category: 'Preferences' },
    { icon: '📦', label: 'Install Extension', shortcut: '', category: 'Extensions' },
    { icon: '🔧', label: 'Run Build Task', shortcut: 'Ctrl+Shift+B', category: 'Tasks' },
    { icon: '🐛', label: 'Start Debugging', shortcut: 'F5', category: 'Debug' },
    { icon: '📝', label: 'New File', shortcut: 'Ctrl+N', category: 'File' },
  ];

  const filteredCommands = searchQuery
    ? commands.filter((cmd) =>
        cmd.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : commands;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-32 z-50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-gradient-to-b from-[#0a0f1e] to-[#050911] backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-[#2563eb]/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none text-sm"
            autoFocus
          />
          <div className="flex items-center gap-1 text-xs text-slate-500 bg-white/5 px-2 py-1 rounded-lg">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </div>

        {/* Commands List */}
        <div className="max-h-96 overflow-auto">
          {filteredCommands.map((command, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-3 hover:bg-white/5 cursor-pointer group transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{command.icon}</span>
                <div>
                  <div className="text-sm text-white group-hover:text-[#2563eb] transition-colors">
                    {command.label}
                  </div>
                  <div className="text-xs text-slate-500">{command.category}</div>
                </div>
              </div>
              {command.shortcut && (
                <div className="flex items-center gap-1 text-xs text-slate-500 bg-white/5 px-2 py-1 rounded-lg">
                  {command.shortcut}
                </div>
              )}
              <ChevronRight className="w-4 h-4 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
          {filteredCommands.length === 0 && (
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              No commands found
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-500 bg-[#050505]">
          <span>Press ESC to close</span>
          <span className="text-[#a3e635] font-semibold">⚡ PARAM IDE</span>
        </div>
      </div>
    </div>
  );
}