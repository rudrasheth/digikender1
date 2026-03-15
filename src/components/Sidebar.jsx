import { useState } from 'react';

const icons = [
  { id: 'home', label: 'Ethereal Home', path: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'data', label: 'Prism Stream', path: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { id: 'settings', label: 'Refraction Settings', path: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

export default function Sidebar({ active, setActive }) {

  return (
    <aside className="w-[100px] flex flex-col items-center py-12 gap-16 relative z-20 bg-white/40 border-r border-white/60 shadow-2xl">
      {/* Brand Prism */}
      <div className="relative group cursor-pointer">
         <div className="absolute -inset-4 bg-prism-magenta opacity-10 blur-2xl group-hover:opacity-30 transition-opacity" />
         <div className="w-16 h-16 rounded-[24px] border border-white/80 bg-white shadow-xl flex items-center justify-center relative overflow-hidden group-hover:rotate-[45deg] transition-transform duration-700">
            <div className="absolute inset-0 bg-gradient-to-tr from-prism-magenta/10 to-prism-cyan/10" />
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
               <path d="M12 2L2 7l10 5 10-5-10-5z" />
               <path d="M2 17l10 5 10-5" />
               <path d="M2 12l10 5 10-5" />
            </svg>
         </div>
      </div>

      <nav className="flex-1 flex flex-col gap-10">
        {icons.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all relative group ${
              active === item.id 
                ? 'bg-slate-900 text-white shadow-[0_0_20px_rgba(0,255,255,0.4)] scale-110' 
                : 'text-slate-300 hover:text-slate-900'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
               <path strokeLinecap="round" strokeLinejoin="round" d={item.path} />
            </svg>
            
            {active === 'home' && item.id === 'home' && (
              <div className="absolute top-0 right-0 w-3 h-3 bg-prism-magenta rounded-full border-2 border-white animate-pulse" />
            )}
            
            {/* Tooltip HUD */}
            <div className="absolute left-full ml-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 pointer-events-none hud-label-light bg-white border border-slate-100 px-4 py-2 rounded-xl shadow-2xl whitespace-nowrap">
               {item.label}
            </div>
          </button>
        ))}
      </nav>

      <div className="flex flex-col items-center gap-10">
         <div className="w-1 h-8 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-1/2 w-full bg-prism-magenta animate-bounce-slow" />
         </div>
         <div className="w-12 h-12 rounded-[20px] bg-slate-900 flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-110 transition-transform">
            LS
         </div>
      </div>
    </aside>
  );
}
