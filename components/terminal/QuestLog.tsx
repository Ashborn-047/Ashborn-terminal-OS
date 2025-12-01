import React from 'react';
import { motion } from 'framer-motion';
import { AvatarMessage } from './AvatarMessage';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';

interface QuestLogProps {
  onBack: () => void;
}

const PROJECTS = [
  {
    id: 'P01',
    name: 'LIFESYNC_OS',
    objective: 'MODULAR AI INFRASTRUCTURE',
    stack: 'PYTHON // TYPESCRIPT // CSS // POWERSHELL',
    result: 'IN DEVELOPMENT',
    desc: 'A modular, AI-powered personal operating system unifying behavioral analytics, adaptive personas, and cross-platform automation. Built to evolve from prototype to production.',
    links: { demo: '', code: 'https://github.com/Ashborn-047/Lifesync' }
  },
  {
    id: 'P02',
    name: 'LIFESYNC_DESIGN_SYSTEM',
    objective: 'DESIGN FOUNDATIONS',
    stack: 'TYPESCRIPT // REACT // CSS // HTML',
    result: '95% COMPLETE',
    desc: 'Comprehensive design system for LifeSync AI – Ashborn Edition v2.0. Includes foundations, iconography, component library, mobile/web templates, and exportable design tokens.',
    links: { demo: 'https://ashborn-047.github.io/LifeSync-Design-System/', code: 'https://github.com/Ashborn-047/LifeSync-Design-System' }
  },
  {
    id: 'P03',
    name: 'WEBTOON_ECOSYSTEM_REDESIGN',
    objective: 'PLATFORM TRANSFORMATION',
    stack: 'TYPESCRIPT',
    result: 'COMPLETE',
    desc: "Strategic UX transformation of Webtoon's platform — modular homepage redesign, micro-personalization engine, and creator-visibility upgrade.",
    links: { demo: 'https://ashborn-047.github.io/Webtoon-Ecosystem-Platform-Redesign-/', code: 'https://github.com/Ashborn-047/Webtoon-Ecosystem-Platform-Redesign-' }
  },
  {
    id: 'P04',
    name: 'PERSONAL_PORTFOLIO_V1.2',
    objective: 'VISUAL IDENTITY',
    stack: 'TYPESCRIPT // CSS',
    result: 'DEPLOYED',
    desc: 'A cinematic portfolio built with React, TypeScript, and Framer Motion — featuring dual Dusk/Dawn themes, particle effects, and custom interactive systems.',
    links: { demo: 'https://duskdawn.xyz', code: 'https://github.com/Ashborn-047/Personal-Portfolio-v1.2' }
  }
];

export const QuestLog: React.FC<QuestLogProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#00ff41]/30 pb-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 hover:bg-[#00ff41]/10 px-2 py-1 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK_TO_HUB</span>
        </button>
        <div className="ml-auto flex gap-4">
          <span>ACCESS: MISSION ARCHIVE</span>
          <span className="text-[#00ff41]/50">FILTER: COMPLETE</span>
        </div>
      </div>

      {/* Project List */}
      <div className="space-y-6 pb-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="border border-[#00ff41]/30 p-6 bg-[#00ff41]/5 hover:border-[#00ff41] transition-colors group"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 border-b border-[#00ff41]/20 pb-2">
              <div className="text-xl font-bold text-shadow-glow">{project.id} // {project.name}</div>
              <div className="text-xs bg-[#00ff41]/10 px-2 py-1 mt-2 md:mt-0">RESULT: {project.result}</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-[#00ff41]/60">OBJECTIVE</div>
                <div>{project.objective}</div>
              </div>
              <div>
                <div className="text-xs text-[#00ff41]/60">TECH STACK</div>
                <div className="text-[#b026ff]">{project.stack}</div>
              </div>
            </div>

            <div className="mb-4 text-[#00ff41]/80 italic whitespace-pre-line">
              "{project.desc}"
            </div>

            <div className="flex gap-4 pt-2 opacity-50 group-hover:opacity-100 transition-opacity">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs hover:text-[#b026ff] hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> LAUNCH_DEMO
                </a>
              )}
              {project.links.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs hover:text-[#b026ff] hover:underline"
                >
                  <Github className="w-3 h-3" /> SOURCE_CODE
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AvatarMessage className="mt-auto border-t border-[#00ff41]/30 pt-4" message="Problem identified. Solution architected. Clean execution." />
    </div>
  );
};