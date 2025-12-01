import React from 'react';
import { motion } from 'framer-motion';
import { AvatarMessage } from './AvatarMessage';
import { getCycle } from '../../utils/getCycle';

interface HubProps {
  onNavigate: (section: string) => void;
}

export const Hub: React.FC<HubProps> = ({ onNavigate }) => {
  const modules = [
    { id: 'profile', label: '[1] STATUS PROFILE', desc: 'IDENTITY // SPECS' },
    { id: 'memory', label: '[2] MEMORY ARCHIVE', desc: 'DATA_SHARDS // HOBBIES' },
    { id: 'quest', label: '[3] QUEST LOG', desc: 'MISSIONS // PROJECTS' },
    { id: 'guild', label: '[4] GUILD NODE', desc: 'COMMS // CONTACT' },
  ];

  return (
    <div className="flex flex-col">
      {/* Header & Avatar Section */}
      <div className="flex flex-col gap-6 mb-8">
        {/* Header Info */}
        <div className="flex justify-between items-start border-b border-[#00ff41]/30 pb-4 text-sm md:text-base">
          <div>
            <div>LOCATION: ORBITAL SECTOR 7</div>
            <div>SYSTEM: STABLE</div>
          </div>
          <div className="text-right hidden md:block">
            <div>{getCycle()}</div>
            <div>Uptime: 99.9%</div>
          </div>
        </div>

        {/* Avatar Message - Now on top */}
        <AvatarMessage
          className="border-b border-[#00ff41]/30 pb-6"
          message="It’s quiet out here. Take a look around. The data is clean."
        />
      </div>

      {/* Main Menu - Vertical Layout */}
      <div className="flex flex-col gap-4 pb-8">
        <div className="text-xl md:text-2xl mb-2 tracking-widest text-shadow-glow">AVAILABLE MODULES:</div>

        <div className="flex flex-col gap-4 w-full">
          {modules.map((mod, index) => (
            <motion.button
              key={mod.id}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(0, 255, 65, 0.1)" }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onNavigate(mod.id)}
              style={{ originX: 0.5, originY: 0.5 }}
              className="group relative border border-[#00ff41] p-6 text-left hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all duration-200 w-full overflow-visible"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl md:text-2xl font-bold mb-1 group-hover:text-glitch group-hover:text-[#b026ff] transition-colors">
                    {mod.label}
                  </div>
                  <div className="text-xs md:text-sm text-[#00ff41]/60 group-hover:text-[#00ff41] transition-colors">
                    {mod.desc}
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-2xl text-[#00ff41]">
                  &gt;&gt;
                </div>
              </div>

              {/* Hover Corner Accents */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[10px] border-r-[10px] border-transparent group-hover:border-[#00ff41] transition-all duration-200" />
              <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[10px] border-l-[10px] border-transparent group-hover:border-[#00ff41] transition-all duration-200" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};