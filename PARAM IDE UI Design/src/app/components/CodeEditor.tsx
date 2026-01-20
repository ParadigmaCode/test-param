import { ChevronRight, X } from 'lucide-react';

export function CodeEditor() {
  const codeLines = [
    { num: 1, content: "import { Engine } from './engine';", color: 'text-purple-400' },
    { num: 2, content: "import { Logger } from './utils';", color: 'text-purple-400' },
    { num: 3, content: "", color: '' },
    { num: 4, content: "export class", color: 'text-pink-400', parts: [
      { text: 'export class ', color: 'text-pink-400' },
      { text: 'ParamSystem', color: 'text-yellow-300' },
      { text: ' {', color: 'text-slate-300' }
    ]},
    { num: 5, content: "  private", color: 'text-pink-400', parts: [
      { text: '  ', color: '' },
      { text: 'private', color: 'text-pink-400' },
      { text: ' engine: ', color: 'text-slate-300' },
      { text: 'Engine', color: 'text-cyan-400' },
      { text: ';', color: 'text-slate-300' }
    ]},
    { num: 6, content: "  private", parts: [
      { text: '  ', color: '' },
      { text: 'private', color: 'text-pink-400' },
      { text: ' logger: ', color: 'text-slate-300' },
      { text: 'Logger', color: 'text-cyan-400' },
      { text: ';', color: 'text-slate-300' }
    ]},
    { num: 7, content: "", color: '' },
    { num: 8, content: "  constructor() {", parts: [
      { text: '  ', color: '' },
      { text: 'constructor', color: 'text-purple-400' },
      { text: '() {', color: 'text-slate-300' }
    ]},
    { num: 9, content: "    this.engine = new Engine();", parts: [
      { text: '    ', color: '' },
      { text: 'this', color: 'text-pink-400' },
      { text: '.engine = ', color: 'text-slate-300' },
      { text: 'new', color: 'text-pink-400' },
      { text: ' Engine();', color: 'text-slate-300' }
    ]},
    { num: 10, content: "    this.logger = new Logger('PARAM');", parts: [
      { text: '    ', color: '' },
      { text: 'this', color: 'text-pink-400' },
      { text: '.logger = ', color: 'text-slate-300' },
      { text: 'new', color: 'text-pink-400' },
      { text: ' Logger(', color: 'text-slate-300' },
      { text: "'PARAM'", color: 'text-green-400' },
      { text: ');', color: 'text-slate-300' }
    ]},
    { num: 11, content: "  }", color: 'text-slate-300' },
    { num: 12, content: "", color: '' },
    { num: 13, content: "  async", parts: [
      { text: '  ', color: '' },
      { text: 'async', color: 'text-pink-400' },
      { text: ' initialize(): ', color: 'text-slate-300' },
      { text: 'Promise', color: 'text-cyan-400' },
      { text: '<', color: 'text-slate-300' },
      { text: 'void', color: 'text-pink-400' },
      { text: '> {', color: 'text-slate-300' }
    ]},
    { num: 14, content: "    this.logger.info('Initializing PARAM System...');", parts: [
      { text: '    ', color: '' },
      { text: 'this', color: 'text-pink-400' },
      { text: '.logger.info(', color: 'text-slate-300' },
      { text: "'Initializing PARAM System...'", color: 'text-green-400' },
      { text: ');', color: 'text-slate-300' }
    ]},
    { num: 15, content: "    await this.engine.start();", parts: [
      { text: '    ', color: '' },
      { text: 'await', color: 'text-pink-400' },
      { text: ' ', color: '' },
      { text: 'this', color: 'text-pink-400' },
      { text: '.engine.start();', color: 'text-slate-300' }
    ]},
    { num: 16, content: "    this.logger.success('System Ready!');", parts: [
      { text: '    ', color: '' },
      { text: 'this', color: 'text-pink-400' },
      { text: '.logger.success(', color: 'text-slate-300' },
      { text: "'System Ready!'", color: 'text-green-400' },
      { text: ');', color: 'text-slate-300' }
    ]},
    { num: 17, content: "  }", color: 'text-slate-300' },
    { num: 18, content: "}", color: 'text-slate-300' },
    { num: 19, content: "", color: '' },
    { num: 20, content: "// Additional code...", color: 'text-slate-500' },
  ];

  const tabs = [
    { name: 'main.ts', isActive: true, isModified: true },
    { name: 'engine.ts', isActive: false, isModified: false },
    { name: 'utils.ts', isActive: false, isModified: false },
  ];

  return (
    <div className="flex-1 bg-[#050505] flex">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Breadcrumb */}
        <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 text-sm text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
          <span className="hover:text-slate-300 cursor-pointer">param_project</span>
          <ChevronRight className="w-4 h-4" />
          <span className="hover:text-slate-300 cursor-pointer">src</span>
          <ChevronRight className="w-4 h-4" />
          <span className="hover:text-slate-300 cursor-pointer">core</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">main.ts</span>
        </div>

        {/* Tabs */}
        <div className="h-10 bg-[#050505] border-b border-white/10 flex items-center px-2 gap-1" style={{ fontFamily: 'Inter, sans-serif' }}>
          {tabs.map((tab, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-xl text-sm cursor-pointer group transition-all ${
                tab.isActive
                  ? 'bg-[#0a0a0a] border-t-2 border-[#2563eb] text-white shadow-[0_-2px_12px_rgba(37,99,235,0.3)]'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-300'
              }`}
            >
              <span>{tab.name}</span>
              {tab.isModified && (
                <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]" title="Modified" />
              )}
              <button className="opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded p-0.5 transition-opacity">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Code Area */}
        <div className="flex-1 overflow-auto" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          <div className="flex">
            {/* Line Numbers */}
            <div className="bg-[#050505] px-4 py-4 text-right select-none border-r border-white/5">
              {codeLines.map((line) => (
                <div key={line.num} className="text-slate-600 text-sm leading-6">
                  {line.num}
                </div>
              ))}
            </div>

            {/* Code Content */}
            <div className="flex-1 px-4 py-4">
              {codeLines.map((line) => (
                <div key={line.num} className="text-sm leading-6">
                  {line.parts ? (
                    <span>
                      {line.parts.map((part, i) => (
                        <span key={i} className={part.color}>
                          {part.text}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className={line.color || 'text-slate-300'}>{line.content}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimap Scrollbar */}
      <div className="w-24 bg-[#0a0a0a] border-l border-white/10 overflow-hidden">
        <div className="p-2 space-y-px" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '2px', lineHeight: '3px' }}>
          {codeLines.map((line, index) => (
            <div
              key={index}
              className="h-2 rounded-sm opacity-60"
              style={{
                backgroundColor: line.content ? (
                  line.parts?.some(p => p.color.includes('pink')) ? '#ec4899' :
                  line.parts?.some(p => p.color.includes('purple')) ? '#a78bfa' :
                  line.parts?.some(p => p.color.includes('cyan')) ? '#22d3ee' :
                  line.parts?.some(p => p.color.includes('green')) ? '#4ade80' :
                  line.parts?.some(p => p.color.includes('yellow')) ? '#fbbf24' :
                  '#64748b'
                ) : 'transparent'
              }}
            />
          ))}
        </div>
        {/* Viewport indicator */}
        <div 
          className="absolute right-24 top-32 w-20 h-32 border-2 border-[#2563eb]/50 bg-[#2563eb]/10 rounded pointer-events-none"
        />
      </div>
    </div>
  );
}
