import React, { useEffect, useRef } from 'react';

export const MatrixRain: React.FC = () => {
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

    const characters = '01'; // Only binary
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    
    // Array to keep track of the y coordinate of each column
    // Initialize with random starting positions above the screen for a staggered start
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; 
    }

    const draw = () => {
      // Semi-transparent black to create trail effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)'; 
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00ff41'; // Terminal green
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        
        // x = column index * font size
        // y = drops[i] * font size
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Draw the character
        // Randomly make some characters brighter/white to simulate "glint"
        if (Math.random() > 0.975) {
            ctx.fillStyle = '#ccffdc'; // Brighter green/white
        } else {
            ctx.fillStyle = '#0f0'; // Standard green
        }
        
        ctx.fillText(text, x, y);
        
        // Reset color for next iteration if we changed it
        ctx.fillStyle = '#0f0'; 

        // Reset drop to top randomly after it has crossed the screen
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Increment y coordinate
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      // Recalculate columns but try to preserve some drop state if possible, or just reset
      const newColumns = Math.floor(width / fontSize);
      // If width increased, add more drops
      if (newColumns > drops.length) {
          for (let i = drops.length; i < newColumns; i++) {
              drops[i] = Math.random() * -100;
          }
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 opacity-20 pointer-events-none"
    />
  );
};
