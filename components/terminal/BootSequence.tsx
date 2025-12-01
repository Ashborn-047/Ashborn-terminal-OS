import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

const sequence = [
  "SYSTEM: INITIALIZING KERNEL...",
  "CHECK: BIOS... OK.",
  "CHECK: MEMORY... OK.",
  "SIGNAL: ACQUIRED.",
  "",
  "STATUS: ONLINE.",
  "USER DETECTED: UNKNOWN SIGNATURE.",
  "",
  ">> Welcome, Traveler.",
  ">> Terminal active."
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  // Phase: 'binary' (typing 1s/0s), 'deleting' (removing binary), 'typing' (actual text)
  const [phase, setPhase] = useState<'binary' | 'deleting' | 'typing'>('binary');
  const [buffer, setBuffer] = useState(""); // The text currently being animated for the active line

  useEffect(() => {
    if (currentLineIndex >= sequence.length) {
      const timeout = setTimeout(onComplete, 800);
      return () => clearTimeout(timeout);
    }

    const targetText = sequence[currentLineIndex];

    // Skip empty lines immediately
    if (targetText === "") {
      setDisplayedLines(prev => [...prev, ""]);
      setCurrentLineIndex(prev => prev + 1);
      setPhase('binary');
      return;
    }

    let timeout: NodeJS.Timeout;

    if (phase === 'binary') {
      // Type random binary until length matches target
      if (buffer.length < targetText.length) {
        timeout = setTimeout(() => {
          const bit = Math.random() > 0.5 ? "1" : "0";
          setBuffer(prev => prev + bit);
        }, 10); // Fast binary typing
      } else {
        // Binary complete, pause briefly then start deleting
        timeout = setTimeout(() => {
          setPhase('deleting');
        }, 150);
      }
    } else if (phase === 'deleting') {
      // Delete character by character
      if (buffer.length > 0) {
        timeout = setTimeout(() => {
          setBuffer(prev => prev.slice(0, -1));
        }, 5); // Very fast deleting
      } else {
        // Deletion complete, start typing actual text
        setPhase('typing');
      }
    } else if (phase === 'typing') {
      // Type actual text
      if (buffer.length < targetText.length) {
        timeout = setTimeout(() => {
          setBuffer(targetText.substring(0, buffer.length + 1));
        }, 30); // Normal typing speed
      } else {
        // Line complete
        timeout = setTimeout(() => {
          setDisplayedLines(prev => [...prev, buffer]);
          setBuffer("");
          setCurrentLineIndex(prev => prev + 1);
          setPhase('binary');
        }, 200); // Pause between lines
      }
    }

    return () => clearTimeout(timeout);
  }, [currentLineIndex, phase, buffer, onComplete]);

  return (
    <div className="h-full w-full flex flex-col justify-center items-start font-mono text-lg md:text-xl leading-relaxed cursor-pointer relative z-10" onClick={onComplete}>
      {/* Loading Profile Header */}
      <div className="text-[#00ff41] text-2xl mb-8 tracking-widest animate-pulse border-b-2 border-[#00ff41]/30 pb-2 w-full">
        LOADING PROFILE: ISOLE_ARCHMAGE
      </div>

      {/* Previously completed lines */}
      {displayedLines.map((line, index) => (
        <div key={index} className="min-h-[1.5em] text-[#00ff41] text-shadow-glow">
          {line}
        </div>
      ))}

      {/* Current animating line */}
      {currentLineIndex < sequence.length && (
        <div className="min-h-[1.5em] text-[#00ff41] text-shadow-glow break-all">
          <span className={`${phase === 'binary' ? 'opacity-70' : ''}`}>
            {buffer}
          </span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-3 h-5 bg-[#00ff41] ml-1 align-middle"
          />
        </div>
      )}

      <div className="mt-8 text-xs text-[#00ff41]/50 animate-pulse">
        [CLICK TO BYPASS]
      </div>
    </div>
  );
};