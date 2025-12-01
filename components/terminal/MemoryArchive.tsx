import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AvatarMessage } from './AvatarMessage';
import { ArrowLeft, Lock, Unlock, Image, Film, Music, Gamepad, Utensils, Map } from 'lucide-react';

interface MemoryArchiveProps {
  onBack: () => void;
  onAllNodesViewed: () => void;
}

const MEMORIES = [
  {
    id: 'photo',
    label: 'NODE 01: PHOTOGRAPHY',
    sub: 'VISUAL_CACHE',
    icon: <Image className="w-6 h-6" />,
    desc: "Freezing time without a stasis field. Light is just data waiting to be captured."
  },
  {
    id: 'anime',
    label: 'NODE 02: ANIME',
    sub: 'CULTURAL_DB',
    icon: <Film className="w-6 h-6" />,
    desc: "Echoes of a louder universe. Reminds me of home. Or what used to be home."
  },
  {
    id: 'music',
    label: 'NODE 03: MUSIC',
    sub: 'AUDIO_WAVE',
    icon: <Music className="w-6 h-6" />,
    desc: "Frequencies that override the silence. Essential for long drifts."
  },
  {
    id: 'game',
    label: 'NODE 04: GAMING',
    sub: 'SIMULATION_LOG',
    icon: <Gamepad className="w-6 h-6" />,
    desc: "Other lives. Other mistakes. It’s good practice for reality."
  },
  {
    id: 'cook',
    label: 'NODE 05: COOKING',
    sub: 'ORGANIC_SYNTHESIS',
    icon: <Utensils className="w-6 h-6" />,
    desc: "Alchemy isn’t dead. It just happens in a pan now."
  },
  {
    id: 'explore',
    label: 'NODE 06: EXPLORATION',
    sub: 'NAV_DATA',
    icon: <Map className="w-6 h-6" />,
    desc: "The map is never finished. I walk until the signal fades."
  }
];

export const MemoryArchive: React.FC<MemoryArchiveProps> = ({ onBack, onAllNodesViewed }) => {
  const [viewedNodes, setViewedNodes] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<typeof MEMORIES[0] | null>(null);

  const handleNodeClick = (node: typeof MEMORIES[0]) => {
    setSelectedNode(node);

    if (!viewedNodes.includes(node.id)) {
      const newViewed = [...viewedNodes, node.id];
      setViewedNodes(newViewed);

      // Check if all nodes are viewed
      if (newViewed.length === MEMORIES.length) {
        console.log("All nodes viewed. Triggering Easter Egg sequence...");
        setTimeout(() => {
          onAllNodesViewed();
        }, 1000); // Reduced delay slightly to 1s for better responsiveness
      }
    }
  };

  return (
    <div className="flex flex-col max-w-4xl mx-auto w-full h-full">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#00ff41]/30 pb-4 mb-6 shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 hover:bg-[#00ff41]/10 px-2 py-1 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK_TO_HUB</span>
        </button>
        <div className="ml-auto">MEMORY ARCHIVE</div>
      </div>

      {/* Vertical Stack List */}
      <div className="flex flex-col gap-4 pb-8 flex-1 overflow-y-auto pr-2">
        {MEMORIES.map((node) => {
          const isViewed = viewedNodes.includes(node.id);
          return (
            <motion.button
              key={node.id}
              whileHover={isViewed ? { scale: 1.01, x: 4 } : {}}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleNodeClick(node)}
              className={`p-4 md:p-6 border ${isViewed ? 'border-[#00ff41] bg-[#00ff41]/10 shadow-[0_0_15px_rgba(0,255,65,0.2)]' : 'border-[#00ff41]/20 bg-black hover:border-[#00ff41]/50'} flex items-center gap-6 relative overflow-hidden group w-full text-left transition-all duration-300`}
            >
              {/* Icon Box */}
              <div className={`p-3 border ${isViewed ? 'border-[#00ff41] text-[#00ff41]' : 'border-[#00ff41]/20 text-[#00ff41]/40'} bg-black transition-colors duration-300`}>
                {node.icon}
              </div>

              {/* Text Info */}
              <div className="flex-1">
                <div className={`font-bold text-lg md:text-xl mb-1 ${isViewed ? 'text-[#00ff41] text-shadow-glow' : 'text-[#00ff41]/60'}`}>
                  {node.label}
                </div>
                <div className="text-xs text-[#00ff41]/40 font-mono">
                  {isViewed ? 'STATUS: RENDERED' : 'STATUS: ENCRYPTED'}
                </div>
              </div>

              {/* Lock Icon */}
              <div className="absolute top-4 right-4">
                {isViewed ? (
                  <Unlock className="w-4 h-4 text-[#00ff41]" />
                ) : (
                  <Lock className="w-4 h-4 text-[#00ff41]/20" />
                )}
              </div>

              {/* Hover Glitch Effect - Only for visited nodes */}
              {isViewed && (
                <div className="absolute inset-0 bg-[#00ff41]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Decryption Modal */}
      <AnimatePresence>
        {selectedNode && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-2xl bg-[#050505] border border-[#00ff41] p-6 md:p-8 shadow-[0_0_50px_rgba(0,255,65,0.2)]"
            >
              <div className="flex justify-between items-start mb-6 border-b border-[#00ff41]/30 pb-4">
                <div>
                  <div className="text-xl md:text-2xl font-bold text-[#b026ff] mb-1">DECRYPTING: {selectedNode.sub}...</div>
                  <div className="text-sm text-[#00ff41]/60">ACCESS GRANTED</div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedNode(null); }}
                  className="text-[#00ff41] hover:bg-[#00ff41] hover:text-black px-3 py-1 border border-[#00ff41] transition-colors"
                >
                  [CLOSE]
                </button>
              </div>

              <div className="font-mono text-lg md:text-xl leading-relaxed text-[#00ff41]/90">
                "{selectedNode.desc}"
              </div>

              <div className="mt-8 text-xs text-[#00ff41]/40 text-right">
                // END OF FRAGMENT
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AvatarMessage className="mt-auto border-t border-[#00ff41]/30 pt-4 shrink-0" message={selectedNode ? "Memory access complete." : "Fragments of the past. Some corrupted, some clear."} />
    </div>
  );
};