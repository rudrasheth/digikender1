import { useState } from 'react';
import Sidebar from './components/Sidebar';
import VideoWorkspace from './components/VideoWorkspace';
import AIOutputPanel from './components/AIOutputPanel';
import ParticlePrism from './components/ParticlePrism';
import StreamExplorer from './components/StreamExplorer';
import GlobalSettings from './components/GlobalSettings';

export default function App() {
  const [isLanded, setIsLanded] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [isSyncing, setIsSyncing] = useState(false);

  const switchPage = (page) => {
    setIsSyncing(true);
    setTimeout(() => {
      setActivePage(page);
      setTimeout(() => setIsSyncing(false), 400);
    }, 400);
  };

  if (!isLanded) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden bg-white coord-grid">
        <ParticlePrism />
        <div className="ethereal-backdrop" />
        
        {/* Floating Liquid Orbs */}
        <div className="liquid-orb top-[-10%] left-[-10%] opacity-40" />
        <div className="liquid-orb bottom-[-10%] right-[-10%] opacity-30" />

        <div className="relative z-10 max-w-6xl w-full flex flex-col items-center text-center space-y-12 reveal-light">
          <div className="space-y-6">
            <div className="hud-label-light text-slate-400">Prism Architecture v5.0</div>
            <h1 className="text-8xl md:text-10xl font-black tracking-tighter leading-none text-slate-900 font-space">
              LINGO<span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-magenta via-prism-cyan to-prism-magenta animate-shine-slow">STREAM</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-500 font-light leading-relaxed">
              Step into the future of content intelligence. A crystalline ecosystem where video data refacts into infinite possibilities. 
            </p>
          </div>

          <div className="relative group cursor-pointer" onClick={() => switchPage('home') || setIsLanded(true)}>
             <div className="absolute -inset-6 bg-gradient-to-r from-prism-magenta/20 to-prism-cyan/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
             <button className="chrome-btn">
                ENTER THE CORE
             </button>
          </div>

          {/* Abstract Hero Image */}
          <div className="relative w-full max-w-5xl aspect-video rounded-[60px] overflow-hidden prism-node group shadow-2xl">
            <img 
              src="ethereal_prism_core.png" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[3s]" 
              alt="Ethereal Core"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
            <div className="absolute inset-0 border-[20px] border-white/50 rounded-[60px] pointer-events-none" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ethereal-dashboard relative h-screen w-screen overflow-hidden coord-grid">
      <ParticlePrism />
      <div className="ethereal-backdrop" />
      
      <Sidebar active={activePage} setActive={switchPage} />
      
      <main className="relative flex flex-col gap-8 reveal-light p-2 overflow-hidden">
        {activePage === 'home' && (
          <>
            <header className="flex justify-between items-end px-6">
               <div className="space-y-1">
                  <h2 className="hud-label-light">Workspace // 01</h2>
                  <div className="text-4xl font-black tracking-tight text-slate-900 italic">Prism_Refractions</div>
               </div>
               <div className="flex gap-12">
                  <div className="text-right">
                     <div className="hud-label-light">Energy</div>
                     <div className="hud-value-light text-prism-magenta">STABLE</div>
                  </div>
                  <div className="text-right">
                     <div className="hud-label-light">Sync</div>
                     <div className="hud-value-light text-slate-900">100%</div>
                  </div>
               </div>
            </header>
            
            <div className="flex-1 prism-node rounded-[48px] overflow-hidden shadow-xl">
               <VideoWorkspace />
            </div>
          </>
        )}

        {activePage === 'data' && <StreamExplorer />}
        {activePage === 'settings' && <GlobalSettings />}
      </main>

      {activePage === 'home' && <AIOutputPanel />}
      {activePage !== 'home' && (
        <div className="w-[420px] p-10 pl-0 flex flex-col gap-10 reveal-light" style={{ animationDelay: '0.2s' }}>
           <div className="prism-node p-10 rounded-[48px] h-full flex flex-col items-center justify-center text-center gap-6">
              <div className="w-20 h-20 rounded-full border-2 border-slate-100 flex items-center justify-center">
                 <div className="w-4 h-4 bg-prism-magenta rounded-full animate-ping" />
              </div>
              <div className="hud-label-light">Deep_Sync_Activeing</div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                 Background neural processing continues in Shard_01 while you explore the architecture.
              </p>
           </div>
        </div>
      )}

      {/* Sync Overlay */}
      <div className={`fixed inset-0 z-[100] bg-white pointer-events-none transition-all duration-500 flex items-center justify-center ${isSyncing ? 'opacity-90' : 'opacity-0'}`}>
         <div className="space-y-4 text-center">
            <div className="hud-label-light text-slate-900 animate-pulse">Syncing_Architecture...</div>
            <div className="h-[2px] w-64 bg-slate-100 relative overflow-hidden">
               <div className="absolute inset-0 bg-slate-900 animate-scan-fast" />
            </div>
         </div>
      </div>
    </div>
  );
}
