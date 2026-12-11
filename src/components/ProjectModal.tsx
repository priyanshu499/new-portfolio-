import React from 'react';
import { Project } from '../types.ts';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { HolographicStackPedestal } from './HolographicStackPedestal.tsx';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#101612] border border-[#A3CB20]/50 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 relative shadow-[0_0_50px_rgba(163,203,32,0.25)] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#A3A3A3] hover:text-[#FAFAFA] p-1.5 rounded-lg border border-[#1F2C23] hover:border-[#A3CB20] transition-colors font-mono text-xs cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span 
            className="w-3.5 h-3.5 rounded-full"
            style={{ backgroundColor: project.accentColor }}
          />
          <span className="text-xs font-mono text-[#A3CB20] uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FAFAFA] font-display mb-3">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-4">
          {project.longDescription}
        </p>

        {/* Interactive 3D Holographic Project Pedestal */}
        <HolographicStackPedestal project={project} />

        {/* Metrics Banner */}
        {project.metrics && (
          <div className="mb-6 p-3.5 rounded-xl bg-[#050907] border border-[#1F2C23] flex items-center gap-3">
            <Cpu size={18} className="text-[#C7E660] shrink-0" />
            <div className="text-xs font-mono">
              <span className="text-[#64746B]">BENCHMARK: </span>
              <span className="text-[#C7E660] font-semibold">{project.metrics}</span>
            </div>
          </div>
        )}

        {/* Key Architectural Highlights */}
        <div className="mb-6 space-y-2.5">
          <h4 className="text-xs font-mono font-bold text-[#FAFAFA] uppercase tracking-wider flex items-center gap-1.5">
            <Layers size={14} className="text-[#A3CB20]" />
            <span>Architecture &amp; Features</span>
          </h4>
          <div className="space-y-2">
            {project.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-[#FAFAFA]/90">
                <CheckCircle2 size={14} className="text-[#A3CB20] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-mono font-bold text-[#FAFAFA] uppercase tracking-wider">
            Technologies Deployed
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-mono text-[#C7E660] bg-[#050907] rounded-lg border border-[#1F2C23]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[#1F2C23] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C7E660] hover:bg-[#D5F275] text-[#050907] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(199,230,96,0.3)]"
            >
              <span>Live Deployment</span>
              <ExternalLink size={13} />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#050907] hover:bg-[#141C17] border border-[#1F2C23] text-[#FAFAFA] text-xs transition-all"
            >
              <Github size={13} />
              <span>Source Repository</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="text-xs font-mono text-[#64746B] hover:text-[#FAFAFA] transition-colors"
          >
            Press ESC or Close
          </button>
        </div>

      </div>
    </div>
  );
};
