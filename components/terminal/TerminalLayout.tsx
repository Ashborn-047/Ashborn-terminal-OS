import React, { ReactNode } from 'react';
import { MatrixRain } from './MatrixRain';

interface TerminalLayoutProps {
  children: ReactNode;
}

export const TerminalLayout: React.FC<TerminalLayoutProps> = ({ children }) => {
  return (
    <div className="relative h-screen w-full bg-[#050505] text-[#00ff41] overflow-hidden font-mono selection:bg-[#00ff41] selection:text-[#050505]">
      <MatrixRain />
      {/* CRT Lines */}
      <div className="crt-overlay fixed inset-0 z-50 pointer-events-none" />
      <div className="scanline fixed inset-0 z-50 pointer-events-none" />

      {/* Vignette */}
      <div className="fixed inset-0 z-40 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)]" />

      {/* Content */}
      <div className="relative z-10 h-screen w-full flex flex-col p-4 md:p-8">
        <div className="flex-1 min-h-0 border border-[#00ff41]/30 relative flex flex-col backdrop-blur-sm bg-[#050505]/80 shadow-[0_0_20px_rgba(0,255,65,0.1)]">
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00ff41] z-20" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00ff41] z-20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00ff41] z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00ff41] z-20" />

          <div className="flex-1 overflow-y-auto overflow-x-visible p-4 md:p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#050505] [&::-webkit-scrollbar-thumb]:bg-[#00ff41] [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-[#050505] hover:[&::-webkit-scrollbar-thumb]:bg-[#b026ff]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};