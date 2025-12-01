import React from 'react';
import { IdVisualRender } from './IdVisualRender';
import { WordGlitchLabel } from './WordGlitchLabel';
import { ArrowLeft, Shield, Zap, Code, Database } from 'lucide-react';

interface ProfileProps {
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onBack }) => {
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
        <div className="ml-auto">ACCESS: PROFILE DATA</div>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">

        {/* ID Card Visual */}
        <div className="w-full md:w-1/2 p-1 relative h-64 md:h-[450px] flex items-center justify-center">
          <IdVisualRender />
        </div>

        {/* Stats */}
        <div className="w-full md:w-2/3 space-y-6">
          <div className="space-y-2">
            <div className="text-2xl md:text-3xl font-bold text-shadow-glow">ID: DRIFTER</div>
            <div className="text-xl text-[#00ff41]/80">CLASS: SYSTEM ARCHITECT</div>
            <div className="text-lg text-[#00ff41]/60">SUBCLASS: AI-AUGMENTED BUILDER</div>
            <div className="text-lg text-[#b026ff]">ORIGIN: [REDACTED]</div>
          </div>

          <div className="space-y-4 mt-8">
            <div className="text-lg border-b border-[#00ff41]/20 pb-2 mb-4">SYSTEM METRICS:</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Attribute label="CORE LOGIC" value="S-TIER" icon={<Code className="w-4 h-4" />} />
              <Attribute label="BUILD VELOCITY" value="OPTIMAL" icon={<Zap className="w-4 h-4" />} />
              <Attribute label="PATTERN FLUENCY" value="ADAPTIVE" icon={<Database className="w-4 h-4" />} />
              <Attribute label="SYSTEM RESILIENCE" value="HARDENED" icon={<Shield className="w-4 h-4" />} />
            </div>
          </div>

          <div className="border border-[#00ff41]/30 p-4 mt-4 bg-[#00ff41]/5">
            <div className="text-sm text-[#00ff41]/60 mb-2">OPERATIVE STACK</div>
            <div className="flex flex-wrap gap-2">
              {['REACT', 'TYPESCRIPT', 'NODE.JS', 'TAILWIND', 'THREE.JS', 'FRAMER_MOTION'].map(skill => (
                <span key={skill} className="px-2 py-1 border border-[#00ff41]/50 text-xs hover:bg-[#00ff41] hover:text-black transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-[#00ff41]/30 pt-4 font-mono text-sm md:text-base text-[#00ff41]/80 italic">
        <WordGlitchLabel />
        "They call it coding here. To me, it’s just structuring intent. Same power. Different language."
      </div>
    </div>
  );
};

const Attribute = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="flex items-center justify-between border-l-2 border-[#00ff41] pl-3 py-1 bg-[#00ff41]/5">
    <div className="flex items-center gap-2 text-sm">
      {icon}
      <span>{label}</span>
    </div>
    <div className="font-bold text-[#00ff41]">{value}</div>
  </div>
);