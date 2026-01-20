import { useState, useEffect } from 'react';
import { TopNav } from '@/app/components/TopNav';
import { Sidebar } from '@/app/components/Sidebar';
import { CodeEditor } from '@/app/components/CodeEditor';
import { Terminal } from '@/app/components/Terminal';
import { CommandPalette } from '@/app/components/CommandPalette';
import { CylinderPanel } from '@/app/components/CylinderPanel';
import { HolographicContextMenu } from '@/app/components/HolographicContextMenu';

export default function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isCylinderPanelOpen, setIsCylinderPanelOpen] = useState(true);
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+K or Cmd+K to open command palette
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
      // Ctrl+Shift+V to toggle cylinder panel
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        setIsCylinderPanelOpen(!isCylinderPanelOpen);
      }
      // Ctrl+Shift+H to toggle holographic context menu
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'H') {
        e.preventDefault();
        setIsContextMenuOpen(!isContextMenuOpen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCylinderPanelOpen, isContextMenuOpen]);

  return (
    <div className="size-full flex flex-col bg-[#050505] text-white overflow-hidden">
      {/* Top Navigation */}
      <TopNav />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Editor and Terminal */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Code Editor */}
          <CodeEditor />

          {/* Terminal */}
          <Terminal />
        </div>

        {/* Cylinder Panel */}
        {isCylinderPanelOpen && (
          <CylinderPanel onClose={() => setIsCylinderPanelOpen(false)} />
        )}
      </div>

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* Holographic Context Menu */}
      <HolographicContextMenu
        isOpen={isContextMenuOpen}
        onClose={() => setIsContextMenuOpen(false)}
        fileName="new_file.js"
        fileExtension="js"
      />
    </div>
  );
}