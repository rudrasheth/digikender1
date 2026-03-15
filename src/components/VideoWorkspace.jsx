import { useState, useEffect } from 'react';

export default function VideoWorkspace() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => (p < 100 ? p + 0.05 : 0));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="h-full w-full flex flex-col p-10 gap-10 overflow-hidden bg-white/20">
      {/* Central Viewport */}
      <div className="flex-1 relative prism-node rounded-[40px] overflow-hidden group shadow-inner">
        <img 
          src="prism_video_thumbnail.png" 
          className="w-full h-full object-cover transition-transform duration-[5s] group-hover:scale-105"
          alt="Prism stream"
        />
        
        {/* Prism Scanner Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-prism-cyan to-transparent shadow-[0_0_15px_rgba(0,255,255,0.8)] opacity-60 animate-scan pointer-events-none" />
        
        {/* HUD Light Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-64 h-64 border border-white/40 rounded-full blur-[2px] opacity-20" />
          
          {isPlaying && (
            <div className="absolute bottom-1/4 left-[15%] space-y-3 reveal-light">
               <div className="hud-label-light">Semantic_Mirror</div>
               <div className="text-3xl font-light text-slate-800 italic">"Analyzing chromatic flow..."</div>
            </div>
          )}

          {/* Controls Floating Bar */}
          <div className="absolute bottom-12 inset-x-12 flex items-center gap-10 backdrop-blur-3xl bg-white/40 border border-white/60 rounded-[40px] p-8 pointer-events-auto shadow-2xl">
             <button 
               onClick={() => setIsPlaying(!isPlaying)}
               className="w-20 h-20 rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
             >
               {isPlaying ? (
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
               ) : (
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><polygon points="5 3 19 12 5 21 5 3"/></svg>
               )}
             </button>

             <div className="flex-1 space-y-4">
                <div className="flex justify-between items-center">
                   <div className="hud-label-light text-slate-900">Refraction Progress</div>
                   <div className="hud-value-light">{Math.round(progress)}%</div>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-slate-900 transition-all duration-300" 
                     style={{ width: `${progress}%` }}
                   />
                </div>
             </div>

             <div className="flex gap-10">
                <div>
                   <div className="hud-label-light">Clarity</div>
                   <div className="hud-value-light">HQ_4K</div>
                </div>
                <div>
                   <div className="hud-label-light">Flux</div>
                   <div className="hud-value-light text-prism-magenta">AUTO</div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Insights Row */}
      <div className="grid grid-cols-4 gap-8">
         {[
           { label: 'Complexity', value: 'High', color: 'text-slate-900' },
           { label: 'Refractions', value: '1,442', color: 'text-prism-magenta' },
           { label: 'Stability', value: '99.9%', color: 'text-prism-cyan' },
           { label: 'Stream', value: 'Live', color: 'text-slate-400' }
         ].map((stat, i) => (
           <div key={i} className="prism-node p-8 rounded-[32px] space-y-3 cursor-pointer group">
              <div className="hud-label-light">{stat.label}</div>
              <div className={`text-3xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</div>
              <div className="h-1 w-12 bg-slate-100 rounded-full group-hover:w-full transition-all duration-500" />
           </div>
         ))}
      </div>
    </div>
  );
}
