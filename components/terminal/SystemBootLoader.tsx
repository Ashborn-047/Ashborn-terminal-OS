import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface SystemBootLoaderProps {
  onComplete: () => void;
}

const BOOT_MESSAGES = [
  "INITIALIZING HARDWARE INTERFACE...",
  "CLEARING SYSTEM CACHES...",
  "VERIFYING INTEGRITY CHECKS...",
  "CONNECTING TO NETWORK...",
  "ATTEMPTING TO RECONNECT...",
  "ESTABLISHING SECURE LINK...",
  "DECRYPTING USER ENVIRONMENT...",
  "SYSTEM READY."
];

export const SystemBootLoader: React.FC<SystemBootLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const totalDuration = 7000; // 7 seconds total boot time
    const intervalTime = 40; // Update every 40ms
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Small delay before switching
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Update messages based on progress
  useEffect(() => {
    // Map progress 0-100 to message index 0-(length-1)
    const newIndex = Math.min(
      Math.floor((progress / 100) * BOOT_MESSAGES.length),
      BOOT_MESSAGES.length - 1
    );
    setMessageIndex(newIndex);
  }, [progress]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative">
      {/* Center content */}
      <div className="w-full max-w-md px-8 flex flex-col items-center gap-6">
        <div className="text-[#00ff41] font-bold tracking-widest text-xl animate-pulse">
          SYSTEM BOOT
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-4 border-2 border-[#00ff41] p-1 shadow-[0_0_10px_rgba(0,255,65,0.3)]">
          {/* Progress Bar Fill */}
          <motion.div
            className="h-full bg-[#00ff41] shadow-[0_0_15px_rgba(0,255,65,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="w-full flex justify-between text-xs font-mono text-[#00ff41]/70">
          <span>BIOS_REV_2.4.1</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Bottom Status Message */}
      <div className="absolute bottom-12 left-0 w-full text-center px-4">
        <div className="font-mono text-[#00ff41] text-sm md:text-base tracking-wider animate-pulse">
          &gt; {BOOT_MESSAGES[messageIndex]}
        </div>
      </div>
    </div>
  );
};
