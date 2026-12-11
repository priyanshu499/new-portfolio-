import React, { useState } from 'react';
import { Leaf, Music, Scan, Code, Play, Rocket, ArrowUpRight, Github, ExternalLink, Filter } from 'lucide-react';
import { Project } from '../types.ts';
import { PROJECTS } from '../data/portfolioData.ts';
import { TiltSpotlightCard } from './TiltSpotlightCard.tsx';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'Full Stack', 'Frontend', 'Tools'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  const getProjectIcon = (iconName: string, color: string) => {
    const props = { size: 20, style: { color } };
    switch (iconName) {
      case 'leaf':
        return <Leaf {...props} />;
      case 'music':
        return <Music {...props} />;
      case 'scan':
        return <Scan {...props} />;
      case 'code':
        return <Code {...props} />;
      case 'play':
        return <Play {...props} />;
      case 'rocket':
        return <Rocket {...props} />;
      default:
        return <Code {...props} />;
    }
  };

  return (
    <section id="projects" className="py-20 relative border-t border-[#1F2C23]/60 bg-[#050907]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#A3CB20]/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: 02 Featured Projects */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#1F2C23]/40 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-[#A3CB20] px-2 py-0.5 rounded border border-[#1F2C23] bg-[#101612]">
                02
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] font-display">
                Featured <span className="text-[#C7E660]">Projects</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-2xl leading-relaxed">
              A collection of web applications I've built, from simple tools to full-stack platforms. Each project solves a real problem.
            </p>
          </div>

          {/* Right Action & Filter Segment */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-[#101612] rounded-lg border border-[#1F2C23]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1F2C23] text-[#C7E660] shadow-sm'
                      : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C7E660] hover:text-[#D5F275] px-3 py-1.5 transition-colors group"
            >
              <span>View All Projects</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Project Cards Grid with 3D Tilt and Spotlight Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <TiltSpotlightCard
              key={project.id}
              onClick={() => onSelectProject(project)}
              maxTilt={7}
              spotlightColor={`${project.accentColor}26`}
              className="group bg-[#101612]/80 hover:bg-[#141C17] border border-[#1F2C23] hover:border-[#A3CB20]/50 rounded-2xl p-5 transition-colors duration-300 flex flex-col justify-between hover:shadow-[0_0_25px_rgba(163,203,32,0.12)]"
            >
              {/* Card Header: Icon & Arrow Link */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#1F2C23] bg-[#0A0F0C] shadow-inner transition-transform group-hover:scale-110"
                    style={{ borderColor: `${project.accentColor}44` }}
                  >
                    {getProjectIcon(project.iconName, project.accentColor)}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#64746B] group-hover:text-[#C7E660] group-hover:bg-[#1F2C23]/60 transition-all cursor-pointer"
                    title="Inspect Project"
                  >
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#FAFAFA] group-hover:text-[#C7E660] transition-colors mb-2 font-display">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#A3A3A3] line-clamp-2 leading-relaxed mb-5">
                  {project.description}
                </p>
              </div>

              {/* Bottom Tags */}
              <div className="pt-4 border-t border-[#1F2C23]/60 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono text-[#A3A3A3] bg-[#0A0F0C] rounded-md border border-[#1F2C23]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="text-[10px] font-mono text-[#64746B] group-hover:text-[#A3CB20] transition-colors">
                  Details →
                </span>
              </div>

              {/* Glowing Corner Accent Line */}
              <div className="absolute top-0 right-0 w-8 h-[2px] bg-gradient-to-l from-[#A3CB20]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </TiltSpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
};
