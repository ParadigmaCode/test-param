import { useState } from 'react';
import { 
  PanelLeft, 
  ChevronRight, 
  ChevronDown, 
  Folder, 
  FolderOpen,
  FileCode,
  FileJson,
  FileText
} from 'lucide-react';

interface FileItem {
  name: string;
  type: 'file' | 'folder';
  extension?: string;
  children?: FileItem[];
  isOpen?: boolean;
  isActive?: boolean;
  isModified?: boolean;
  isGitIndexed?: boolean;
}

const fileTree: FileItem[] = [
  {
    name: 'param_project',
    type: 'folder',
    isOpen: true,
    children: [
      {
        name: 'src',
        type: 'folder',
        isOpen: true,
        children: [
          {
            name: 'core',
            type: 'folder',
            isOpen: true,
            children: [
              { name: 'main.ts', type: 'file', extension: 'ts', isActive: true, isModified: true },
              { name: 'engine.ts', type: 'file', extension: 'ts', isGitIndexed: true },
              { name: 'utils.ts', type: 'file', extension: 'ts', isGitIndexed: true },
            ]
          },
          {
            name: 'components',
            type: 'folder',
            children: [
              { name: 'Button.tsx', type: 'file', extension: 'ts', isModified: true },
              { name: 'Input.tsx', type: 'file', extension: 'ts', isGitIndexed: true },
            ]
          },
          { name: 'index.ts', type: 'file', extension: 'ts', isGitIndexed: true },
        ]
      },
      {
        name: 'public',
        type: 'folder',
        children: [
          { name: 'assets', type: 'folder' },
        ]
      },
      { name: 'package.json', type: 'file', extension: 'json', isGitIndexed: true },
      { name: 'tsconfig.json', type: 'file', extension: 'json', isGitIndexed: true },
      { name: 'README.md', type: 'file', extension: 'md', isGitIndexed: true },
    ]
  }
];

function getFileIcon(extension?: string) {
  switch (extension) {
    case 'ts':
    case 'tsx':
    case 'js':
    case 'jsx':
      return <FileCode className="w-4 h-4 text-[#2563eb]" />;
    case 'json':
      return <FileJson className="w-4 h-4 text-amber-400" />;
    case 'py':
      return <FileCode className="w-4 h-4 text-green-400" />;
    case 'md':
      return <FileText className="w-4 h-4 text-slate-400" />;
    default:
      return <FileText className="w-4 h-4 text-slate-400" />;
  }
}

function FileTreeItem({ item, depth = 0 }: { item: FileItem; depth?: number }) {
  const [isOpen, setIsOpen] = useState(item.isOpen || false);

  const handleToggle = () => {
    if (item.type === 'folder') {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div>
      <div
        className={`flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-white/5 rounded-lg transition-all ${
          item.isActive ? 'bg-[#2563eb]/10 border-l-2 border-[#2563eb] shadow-[0_0_20px_rgba(37,99,235,0.4)]' : ''
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px`, fontFamily: 'Inter, sans-serif' }}
        onClick={handleToggle}
      >
        {item.type === 'folder' && (
          <>
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
            {isOpen ? (
              <FolderOpen className="w-4 h-4 text-[#a3e635]" />
            ) : (
              <Folder className="w-4 h-4 text-[#a3e635]" />
            )}
          </>
        )}
        {item.type === 'file' && (
          <>
            <span className="w-4" />
            {getFileIcon(item.extension)}
          </>
        )}
        <span className={`text-sm flex-1 ${item.isActive ? 'text-white font-medium' : 'text-slate-300'}`}>
          {item.name}
        </span>
        {/* Status Dots */}
        {item.type === 'file' && (
          <>
            {item.isModified && (
              <div 
                className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]" 
                title="Modified"
              />
            )}
            {item.isGitIndexed && !item.isModified && (
              <div 
                className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" 
                title="Git Indexed"
              />
            )}
          </>
        )}
      </div>
      {item.type === 'folder' && isOpen && item.children && (
        <div>
          {item.children.map((child, index) => (
            <FileTreeItem key={index} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className="w-12 bg-[#050505] border-r border-white/10 flex flex-col items-center py-2">
        <button
          onClick={() => setIsCollapsed(false)}
          className="p-2 hover:bg-white/5 rounded"
        >
          <PanelLeft className="w-5 h-5 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-64 bg-[#050505] border-r border-white/10 flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-white/10 flex items-center justify-between px-3">
        <span className="text-sm text-slate-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
          EXPLORER
        </span>
        <button
          onClick={() => setIsCollapsed(true)}
          className="p-1 hover:bg-white/5 rounded"
        >
          <PanelLeft className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-auto py-2">
        {fileTree.map((item, index) => (
          <FileTreeItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
}