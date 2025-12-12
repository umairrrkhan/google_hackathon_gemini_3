import React, { useRef, useState, useEffect } from 'react';

export const HeroBrush: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top;  // y position within the element.
    
    // Calculate rotation based on cursor position relative to center
    // Range: -20deg to 20deg
    const xPct = (x / rect.width) - 0.5;
    const yPct = (y / rect.height) - 0.5;

    setRotation({
      x: -yPct * 25, // Invert Y for natural tilt
      y: xPct * 25
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[500px] md:h-[700px] flex items-center justify-center perspective-1000 overflow-visible cursor-pointer group"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-96 bg-dental-400/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />

      {/* The 3D Brush Container - Interactive */}
      <div 
        className="relative w-16 h-[500px] preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.1)`
        }}
      >
         
         {/* Brush Head (Bristles area) */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-20 bg-white rounded-t-3xl shadow-xl z-20 flex flex-col items-center justify-center gap-1 preserve-3d">
             {/* Bristles */}
             <div className="w-10 h-14 bg-gradient-to-b from-mint-500 to-dental-500 rounded-t-2xl opacity-90 relative overflow-hidden translate-z-2">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMiIvPgo8L3N2Zz4=')] opacity-50"></div>
             </div>
         </div>

         {/* Neck */}
         <div className="absolute top-16 left-1/2 -translate-x-1/2 w-6 h-24 bg-gradient-to-r from-slate-100 to-slate-300 z-10 rounded-b-lg transform -translate-z-1"></div>

         {/* Body (Handle) */}
         <div className="absolute top-36 left-1/2 -translate-x-1/2 w-14 h-80 bg-gradient-to-r from-slate-800 to-slate-900 rounded-b-full rounded-t-3xl shadow-2xl z-20 flex flex-col items-center preserve-3d">
             
             {/* Power Button */}
             <div className="mt-8 w-6 h-6 rounded-full bg-dental-500 shadow-[0_0_15px_rgba(14,165,233,0.6)] border-2 border-slate-700 hover:bg-dental-400 transition-colors"></div>
             
             {/* Indicator Lights */}
             <div className="mt-4 flex flex-col gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)] animate-pulse"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
             </div>

             {/* Texture/Grip */}
             <div className="mt-12 w-full px-3 flex flex-col gap-1 opacity-20">
                 {[...Array(10)].map((_, i) => (
                     <div key={i} className="w-full h-[2px] bg-white rounded-full"></div>
                 ))}
             </div>
             
             {/* Brand Logo Area */}
             <div className="absolute bottom-12 text-slate-500 text-[10px] font-bold tracking-[4px] rotate-90">
                 DENTAI
             </div>
         </div>
      </div>
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-dental-200 rounded-full opacity-50 animate-spin-slow pointer-events-none"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 border border-dashed border-dental-300 rounded-full opacity-30 animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse' }}></div>
      
      <div className="absolute bottom-10 text-slate-400 text-sm font-medium tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        MOVE MOUSE TO ROTATE
      </div>
    </div>
  );
};