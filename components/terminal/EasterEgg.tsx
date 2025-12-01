import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface EasterEggProps {
  onClose: () => void;
}

const STORY_LINES = [
  "I wasn’t always a developer. In another place, I wove reality with my hands. Archmage. Weaver. God-touched. Whatever you call it.",
  "Then the void swallowed me. Woke up here. No mana. Just electricity.",
  "So I adapted. Generative AI? That’s just synthetic conjuring. Code? That’s the new incantation. I didn’t lose my magic. I just upgraded the hardware."
];

export const EasterEgg: React.FC<EasterEggProps> = ({ onClose }) => {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex < STORY_LINES.length) {
      const timer = setTimeout(() => {
        setLineIndex(prev => prev + 1);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [lineIndex]);

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl overflow-y-auto easter-egg-container">
      <style>{`
        .easter-egg-container {
          scrollbar-color: #b026ff #000000 !important;
        }
        .easter-egg-container::-webkit-scrollbar {
          width: 8px !important;
        }
        .easter-egg-container::-webkit-scrollbar-track {
          background: #000000 !important;
        }
        .easter-egg-container::-webkit-scrollbar-thumb {
          background-color: #b026ff !important;
          border-radius: 9999px !important;
          border: 1px solid #000000 !important;
        }
        .easter-egg-container::-webkit-scrollbar-thumb:hover {
          background-color: #c55cff !important;
        }
      `}</style>
      <div className="min-h-full w-full flex flex-col items-center justify-center p-8 text-center">
        <div className="absolute inset-0 pointer-events-none bg-[#b026ff]/10 animate-pulse fixed" />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl w-full border-2 border-[#b026ff] p-8 md:p-12 bg-black shadow-[0_0_50px_rgba(176,38,255,0.3)] relative overflow-hidden shrink-0 my-8"
        >
          {/* Glitch decorations */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#b026ff] animate-[glitch_1s_infinite]" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-[#b026ff] animate-[glitch_1.5s_infinite]" />

          <div className="text-[#b026ff] text-xl md:text-2xl font-bold mb-8 animate-pulse">
            SYSTEM ALERT: MEMORY LEAK DETECTED.
            <br />
            WARNING: REALITY ANCHOR UNSTABLE.
          </div>

          <div className="space-y-6 text-lg md:text-xl leading-relaxed font-mono text-white">
            {STORY_LINES.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: idx <= lineIndex ? 1 : 0,
                  x: idx <= lineIndex ? 0 : -20
                }}
                transition={{ duration: 0.5 }}
                className={idx === STORY_LINES.length - 1 ? "text-[#b026ff]" : "text-gray-300"}
              >
                "{line}"
              </motion.p>
            ))}
          </div>

          {lineIndex >= STORY_LINES.length && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={onClose}
              className="mt-12 px-6 py-3 border border-[#b026ff] text-[#b026ff] hover:bg-[#b026ff] hover:text-white transition-colors"
            >
              RESTORE_REALITY_ANCHOR
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
