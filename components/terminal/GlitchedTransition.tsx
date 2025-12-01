import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface GlitchedTransitionProps {
  onComplete: () => void;
}

export const GlitchedTransition: React.FC<GlitchedTransitionProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const characters = '01'; // Binary only
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);

    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * height / fontSize;
    }

    let glitchIntensity = 1;
    let frame = 0;

    const draw = () => {
      // More intense fade for glitch effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, width, height);

      // Random glitch rectangles
      if (Math.random() > 0.7) {
        ctx.fillStyle = `rgba(176, 38, 255, ${Math.random() * 0.3})`;
        const gx = Math.random() * width;
        const gy = Math.random() * height;
        const gw = Math.random() * 200;
        const gh = Math.random() * 20;
        ctx.fillRect(gx, gy, gw, gh);
      }

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Glitchy color variations
        if (Math.random() > 0.9) {
          ctx.fillStyle = '#b026ff'; // Purple glitch
        } else if (Math.random() > 0.95) {
          ctx.fillStyle = '#ff0066'; // Pink glitch
        } else if (Math.random() > 0.97) {
          ctx.fillStyle = '#00ffff'; // Cyan glitch
        } else {
          ctx.fillStyle = '#00ff41'; // Terminal green
        }

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.95) {
          drops[i] = 0;
        }

        drops[i] += glitchIntensity;
      }

      frame++;

      // Increase intensity over time
      if (frame < 45) {
        glitchIntensity = 1 + (frame / 45) * 2;
      }
    };

    const interval = setInterval(draw, 33);

    // Complete after 1.5 seconds
    const timeout = setTimeout(() => {
      onComplete();
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#050505]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      {/* Glitch overlay effects */}
      <motion.div
        className="absolute inset-0 bg-[#b026ff]"
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0.3, 0, 0.5, 0, 0.2, 0],
        }}
        transition={{
          duration: 1.5,
          times: [0, 0.1, 0.2, 0.4, 0.6, 0.8, 1]
        }}
      />

      {/* Horizontal glitch lines */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0, 1, 0] }}
        transition={{ duration: 1.5, repeat: 2 }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[2px] bg-[#00ff41] w-full"
            style={{ top: `${(i / 20) * 100}%` }}
            animate={{
              x: [0, -100, 50, -30, 0],
              opacity: [0, 1, 0.5, 1, 0]
            }}
            transition={{
              duration: 0.3,
              delay: i * 0.03,
              repeat: 3
            }}
          />
        ))}
      </motion.div>

      {/* Central glitch text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0, 1, 0.5] }}
        transition={{ duration: 1.5 }}
      >
        <div className="text-[#00ff41] font-mono text-4xl tracking-widest font-bold">
          <motion.div
            animate={{
              x: [-5, 5, -3, 3, 0],
              textShadow: [
                '0 0 10px #b026ff',
                '5px 0 10px #00ff41, -5px 0 10px #ff0066',
                '0 0 10px #b026ff',
                '-3px 0 10px #00ffff, 3px 0 10px #ff0066',
                '0 0 20px #00ff41'
              ]
            }}
            transition={{ duration: 1.5, repeat: 1 }}
          >
            ACCESS_GRANTED
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};