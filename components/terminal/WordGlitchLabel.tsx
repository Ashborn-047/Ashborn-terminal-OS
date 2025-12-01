import React, { useState, useEffect, useRef } from 'react';

const WORDS = ["TERMINAL", "SIGNAL", "ECHO", "NEXUS", "DRIFTER", "IDENT", "NODE"];
const DEFAULT_WORD = "NEXUS";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&";

export const WordGlitchLabel: React.FC = () => {
    const [text, setText] = useState(DEFAULT_WORD);
    const [opacity, setOpacity] = useState(1);
    const [transform, setTransform] = useState("translate(0,0)");
    const [isCorrupted, setIsCorrupted] = useState(false);

    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const triggerGlitch = () => {
            // Random delay for next glitch (1.8s - 3.2s)
            const nextDelay = 1800 + Math.random() * 1400;

            // Glitch duration (150ms - 300ms)
            const duration = 150 + Math.random() * 150;
            const startTime = Date.now();

            const glitchFrame = () => {
                const elapsed = Date.now() - startTime;

                if (elapsed < duration) {
                    // --- Glitch State ---

                    // 1. Random Word or Corrupted Block
                    if (Math.random() < 0.1) {
                        setIsCorrupted(true);
                        setText("█▓▒░█░▒▓█");
                    } else {
                        setIsCorrupted(false);
                        // Pick random word from list
                        const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];

                        // Jitter characters
                        const jittered = randomWord.split('').map(c =>
                            Math.random() < 0.3 ? CHARS[Math.floor(Math.random() * CHARS.length)] : c
                        ).join('');

                        setText(jittered);
                    }

                    // 2. Opacity Flicker
                    setOpacity(0.4 + Math.random() * 0.6);

                    // 3. Horizontal Shift
                    const shiftX = (Math.random() - 0.5) * 4; // -2px to 2px
                    setTransform(`translate(${shiftX}px, 0)`);

                    // Schedule next frame
                    timeoutRef.current = setTimeout(glitchFrame, 50);
                } else {
                    // --- Reset to Normal ---
                    setText(DEFAULT_WORD);
                    setOpacity(1);
                    setTransform("translate(0,0)");
                    setIsCorrupted(false);

                    // Schedule next burst
                    timeoutRef.current = setTimeout(triggerGlitch, nextDelay);
                }
            };

            // Start the burst
            glitchFrame();
        };

        // Initial start
        timeoutRef.current = setTimeout(triggerGlitch, 2000);

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return (
        <span
            className="font-mono font-bold mr-2 text-[#00ff41] inline-block"
            style={{
                opacity,
                transform,
                textShadow: isCorrupted ? "2px 0 #b026ff, -2px 0 #00ff41" : "none"
            }}
        >
            [{text}]:
        </span>
    );
};
