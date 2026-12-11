import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData.ts';

interface TerminalLine {
  type: 'cmd' | 'output' | 'info';
  text: string;
}

export const LiveTerminal: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'cmd', text: 'whoami' },
    { type: 'output', text: PERSONAL_INFO.name },
    { type: 'cmd', text: 'college' },
    { type: 'output', text: EDUCATION.institution },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of terminal when history updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim().toLowerCase();
    if (!trimmed) return;

    const newLines: TerminalLine[] = [{ type: 'cmd', text: trimmed }];

    switch (trimmed) {
      case 'help':
        newLines.push({ type: 'output', text: 'Commands: whoami, college, education, skills, projects, contact, clear, date, stack' });
        break;
      case 'whoami':
        newLines.push({ type: 'output', text: `${PERSONAL_INFO.name} — Full Stack Developer & AI Enthusiast` });
        break;
      case 'college':
      case 'education':
      case 'university':
      case 'institute':
        newLines.push({ type: 'output', text: `${EDUCATION.institution} (${EDUCATION.degree}, ${EDUCATION.batch})` });
        break;
      case 'skills':
        newLines.push({ type: 'output', text: 'React, Next.js, TypeScript, Node.js, Python, PostgreSQL, MongoDB, Three.js, LLM Agents' });
        break;
      case 'projects':
        newLines.push({ type: 'output', text: 'CraveAI, ForgeLog, AI Resume Analyzer, Clearcode, Stream Flix, YTMP' });
        break;
      case 'contact':
        newLines.push({ type: 'output', text: 'Email: priyanshu.singh.dev@gmail.com | Available for high-impact roles & builds.' });
        break;
      case 'stack':
        newLines.push({ type: 'output', text: 'Architecture: React 19 + TypeScript + Vite + Tailwind CSS + Three.js + Node/Express' });
        break;
      case 'date':
        newLines.push({ type: 'output', text: new Date().toString() });
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        newLines.push({ type: 'output', text: `command not found: ${trimmed}. Type 'help' for available commands.` });
    }

    setHistory(prev => [...prev, ...newLines]);
    setInputVal('');
  };

  const copyTerminalText = () => {
    const content = history.map(h => (h.type === 'cmd' ? `priyanshu@dev:~$ ${h.text}` : h.text)).join('\n');
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-[340px] sm:max-w-[400px] bg-[#101612]/90 backdrop-blur-md rounded-xl border border-[#1F2C23] p-4 text-xs font-mono shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#A3CB20]/40 hover:shadow-[0_0_20px_rgba(163,203,32,0.15)]">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1F2C23]/60 mb-3 select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/90" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/90" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/90" />
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[#A3A3A3]/70">
          <Terminal size={12} className="text-[#A3CB20]" />
          <span>priyanshu@dev: ~</span>
        </div>
        <button 
          onClick={copyTerminalText} 
          title="Copy terminal session"
          className="text-[#64746B] hover:text-[#FAFAFA] transition-colors p-1"
        >
          {copied ? <Check size={12} className="text-[#A3CB20]" /> : <Copy size={12} />}
        </button>
      </div>

      {/* Terminal Body */}
      <div className="space-y-1.5 text-[11px] leading-relaxed max-h-[160px] overflow-y-auto pr-1">
        {history.map((line, i) => (
          <div key={i} className="break-words">
            {line.type === 'cmd' ? (
              <div className="flex items-start gap-1">
                <span className="text-[#A3CB20] font-medium shrink-0">priyanshu@dev:~$</span>
                <span className="text-[#FAFAFA]">{line.text}</span>
              </div>
            ) : (
              <div className="text-[#A3A3A3] pl-2 border-l border-[#1F2C23] my-0.5">
                {line.text}
              </div>
            )}
          </div>
        ))}

        {/* Live Input Prompt */}
        <form onSubmit={handleCommand} className="flex items-center gap-1 pt-1">
          <span className="text-[#A3CB20] font-medium shrink-0">priyanshu@dev:~$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="_"
            className="bg-transparent border-none outline-none text-[#FAFAFA] w-full font-mono text-[11px] placeholder-[#C7E660] focus:ring-0 p-0"
          />
        </form>
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
};
