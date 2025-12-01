import React from 'react';
import { motion } from 'framer-motion';
import { WordGlitchLabel } from './WordGlitchLabel';

interface AvatarMessageProps {
  message: string;
  className?: string;
}

export const AvatarMessage: React.FC<AvatarMessageProps> = ({ message, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${className}`}
    >
      <div className="flex items-start gap-4">
        <div className="font-mono text-sm md:text-base text-[#00ff41]/80 italic">
          <WordGlitchLabel />
          "{message}"
        </div>
      </div>
    </motion.div>
  );
};
