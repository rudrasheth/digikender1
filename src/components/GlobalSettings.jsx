import React from 'react';

export default function GlobalSettings() {
  return (
    <div className="flex-1 flex flex-col p-10 gap-10 overflow-hidden bg-white/20">
      <header className="space-y-1">
        <h2 className="hud-label-light">System // Control</h2>
        <div className="text-4xl font-black tracking-tight text-slate-900 italic">Refraction_Parameters</div>
      </header>

      <div className="flex-1 grid grid-cols-2 gap-12 overflow-y-auto pr-4 custom-scrollbar">
        {/* Aesthetic Calibration */}
        <section className="prism-node p-10 rounded-[48px] space-y-8">
           <h3 className="hud-label-light text-prism-magenta">Aesthetic_Calibration</h3>
           
           <div className="space-y-6">
              {[
                { label: 'Prism Intensity', val: '88%' },
                { label: 'Refraction Index', val: '1.44' },
                { label: 'Chromatic Shift', val: 'Minimal' }
              ].map((setting, i) => (
                <div key={i} className="space-y-3">
                   <div className="flex justify-between items-center">
                      <div className="text-sm font-bold text-slate-700">{setting.label}</div>
                      <div className="hud-value-light">{setting.val}</div>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900" style={{ width: setting.val.includes('%') ? setting.val : '60%' }} />
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Neural Sync Protocol */}
        <section className="prism-node p-10 rounded-[48px] space-y-8">
           <h3 className="hud-label-light text-prism-cyan">Neural_Sync_Protocol</h3>
           
           <div className="space-y-4">
              {[
                { label: 'Bio-Encryption', active: true },
                { label: 'Synaptic Firewall', active: true },
                { label: 'VOID_Tunneling', active: false },
                { label: 'Zero_G_Processing', active: true }
              ].map((opt, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-white/50 border border-white/80">
                   <span className="text-sm font-black text-slate-900 tracking-tight">{opt.label}</span>
                   <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${opt.active ? 'bg-slate-900' : 'bg-slate-200'}`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${opt.active ? 'left-7' : 'left-1'}`} />
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Core Identity */}
        <section className="col-span-2 prism-node p-10 rounded-[48px] flex items-center gap-12">
           <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center text-white text-3xl font-black italic">
              LS
           </div>
           <div className="space-y-2">
              <div className="text-2xl font-black text-slate-900">LINGOSTREAM_CORE_SYSTEM</div>
              <div className="text-sm text-slate-500 font-light">Version 5.0.4. Shard ID: PRISM_ALPHA_009. Running on Distributed Ethereal Mesh.</div>
           </div>
           <div className="ml-auto">
              <button className="chrome-btn">PERSIST_CHANGES</button>
           </div>
        </section>
      </div>
    </div>
  );
}
