import React, { useState } from 'react';
import { X, Download, Printer, Check, Phone, Mail, Github, Linkedin, Award, BookOpen, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, EXPERIENCES, ACHIEVEMENTS, TECHNICAL_SKILLS, EDUCATION } from '../data/portfolioData.ts';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#C7E660', '#A3CB20', '#FAFAFA']
    });
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#101612] border border-[#A3CB20]/50 rounded-2xl max-w-3xl w-full max-h-[94vh] flex flex-col shadow-[0_0_50px_rgba(163,203,32,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1F2C23] shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#050907]">
              CV / RESUME
            </span>
            <span className="text-xs text-[#A3A3A3] hidden sm:inline">Priyanshu Singh — Full Stack Developer</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title="Print Resume"
              className="p-1.5 rounded-lg border border-[#1F2C23] bg-[#050907] text-[#A3A3A3] hover:text-[#FAFAFA] hover:border-[#A3CB20]/40 transition-colors cursor-pointer"
            >
              <Printer size={15} />
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C7E660] text-[#050907] font-semibold text-xs shadow-[0_0_12px_rgba(199,230,96,0.3)] hover:bg-[#D5F275] transition-all cursor-pointer"
            >
              {downloaded ? <Check size={13} /> : <Download size={13} />}
              <span>{downloaded ? 'Downloaded!' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-[#1F2C23] text-[#A3A3A3] hover:text-[#FAFAFA] transition-colors ml-2 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-left font-sans selection:bg-[#A3CB20]/30 text-xs text-[#FAFAFA]">
          
          {/* Header */}
          <div className="border-b border-[#1F2C23] pb-5 text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FAFAFA] tracking-tight font-display">
              Priyanshu <span className="text-[#C7E660]">Singh</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#A3CB20]">
              Full Stack Developer | B.Tech CSE @ ABV-IIITM Gwalior
            </p>

            {/* Contact links strip */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[11px] font-mono text-[#A3A3A3]">
              <div className="flex items-center gap-1 hover:text-[#FAFAFA]">
                <Phone size={12} className="text-[#C7E660]" />
                <span>+91-8957832580</span>
              </div>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:text-[#C7E660] transition-colors">
                <Mail size={12} className="text-[#C7E660]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#C7E660] transition-colors">
                <Github size={12} className="text-[#C7E660]" />
                <span>github.com/priyanshu499</span>
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#C7E660] transition-colors">
                <Linkedin size={12} className="text-[#C7E660]" />
                <span>linkedin.com/in/priyanshu-s-055</span>
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold text-[#C7E660] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#1F2C23]/60 pb-1">
              <BookOpen size={13} />
              <span>Education</span>
            </h2>
            <div className="pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-[#FAFAFA]">
                <span className="text-xs sm:text-sm font-bold text-[#FAFAFA]">{EDUCATION.institution}</span>
                <span className="font-mono text-[#64746B] text-[11px] font-normal">{EDUCATION.batch}</span>
              </div>
              <div className="text-[11px] text-[#C7E660] font-medium pt-0.5">
                {EDUCATION.degree}
              </div>
              <div className="text-[11px] text-[#A3A3A3] pt-0.5 leading-relaxed">
                <span className="text-[#FAFAFA] font-medium">Relevant Coursework: </span>
                <span>{EDUCATION.coursework}</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold text-[#C7E660] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#1F2C23]/60 pb-1">
              <Layers size={13} />
              <span>Experience</span>
            </h2>
            
            {/* Innovate Loop */}
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <span className="font-bold text-[#FAFAFA]">Innovate Loop</span>
                  <span className="text-[#64746B]"> — </span>
                  <span className="text-[#C7E660]">Web Development Intern</span>
                </div>
                <div className="font-mono text-[11px] text-[#64746B]">
                  <span>May 2026 – Jul 2026</span>
                  <span className="mx-1">|</span>
                  <span>Remote</span>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-[#A3A3A3] pl-1">
                <li>Developed responsive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.</li>
                <li>Built reusable React components to improve maintainability and scalability.</li>
                <li>Integrated REST APIs and managed application state for interactive user experiences.</li>
                <li>Improved website performance through optimization, lazy loading, and responsive design techniques.</li>
              </ul>
            </div>

            {/* Fiverr */}
            <div className="space-y-1 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <span className="font-bold text-[#FAFAFA]">Fiverr</span>
                  <span className="text-[#64746B]"> — </span>
                  <span className="text-[#C7E660]">Freelance Web Developer</span>
                </div>
                <div className="font-mono text-[11px] text-[#64746B]">
                  <span>2026</span>
                  <span className="mx-1">|</span>
                  <span>Remote</span>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-[#A3A3A3] pl-1">
                <li>Delivered responsive websites and custom web solutions for clients.</li>
                <li>Developed modern user interfaces using React.js and JavaScript.</li>
                <li>Worked directly with clients to gather requirements and implement features.</li>
                <li>Optimized performance and ensured cross-device compatibility.</li>
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold text-[#C7E660] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#1F2C23]/60 pb-1">
              <Layers size={13} />
              <span>Projects</span>
            </h2>

            {/* ForgeLog */}
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <span className="font-bold text-[#FAFAFA]">ForgeLog – High Throughput Message Broker</span>
                <span className="font-mono text-[10px] text-[#A3CB20]">C, TCP Networking, Multithreading</span>
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#A3A3A3] pl-1">
                <li>Designed and developed a high-performance message broker using a ring-buffer architecture.</li>
                <li>Implemented multi-threaded producer-consumer workflows using synchronization primitives.</li>
                <li>Built non-blocking TCP networking modules for efficient communication.</li>
                <li>Added JSON-based telemetry and monitoring for performance diagnostics.</li>
                <li>Optimized concurrent message processing for scalable distributed systems.</li>
              </ul>
            </div>

            {/* LedgerCore */}
            <div className="space-y-1 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <span className="font-bold text-[#FAFAFA]">LedgerCore – Double Entry Ledger Wallet Platform</span>
                <span className="font-mono text-[10px] text-[#A3CB20]">TypeScript, PostgreSQL, Redis, Kafka, Docker, Kubernetes</span>
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#A3A3A3] pl-1">
                <li>Developed a financial transaction platform based on double-entry accounting principles.</li>
                <li>Designed immutable append-only journals and reverse-entry refund mechanisms.</li>
                <li>Implemented idempotency handling to prevent duplicate transaction processing.</li>
                <li>Integrated PostgreSQL, Redis, Kafka, Docker, and Kubernetes.</li>
                <li>Applied distributed systems concepts for high-volume financial operations.</li>
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold text-[#C7E660] uppercase tracking-wider border-b border-[#1F2C23]/60 pb-1">
              Technical Skills
            </h2>
            <div className="space-y-1 text-[11px] pt-1">
              <div>
                <span className="font-bold text-[#FAFAFA]">Languages: </span>
                <span className="text-[#A3A3A3]">{TECHNICAL_SKILLS.languages.join(', ')}</span>
              </div>
              <div>
                <span className="font-bold text-[#FAFAFA]">Technologies: </span>
                <span className="text-[#A3A3A3]">{TECHNICAL_SKILLS.technologies.join(', ')}</span>
              </div>
              <div>
                <span className="font-bold text-[#FAFAFA]">Tools: </span>
                <span className="text-[#A3A3A3]">{TECHNICAL_SKILLS.tools.join(', ')}</span>
              </div>
              <div>
                <span className="font-bold text-[#FAFAFA]">Core CS: </span>
                <span className="text-[#A3A3A3]">{TECHNICAL_SKILLS.coreCS.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold text-[#C7E660] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#1F2C23]/60 pb-1">
              <Award size={13} />
              <span>Achievements</span>
            </h2>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-[#A3A3A3] pl-1 pt-1">
              {ACHIEVEMENTS.map((ach, i) => (
                <li key={i}>{ach}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};
