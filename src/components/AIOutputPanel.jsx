import { useState } from 'react';
import ProcessingGraph from './ProcessingGraph';

const items = [
  { id: '01', title: 'Conceptual Mirror', content: 'Extracting deep hierarchical concepts from visual flow.' },
  { id: '02', title: 'Prism Mapping', content: 'Synchronizing metadata across 12 distributed neural shards.' },
  { id: '03', title: 'Luxe Summary', content: 'Finalizing high-fidelity intelligence report for Node_01.' },
];

export default function AIOutputPanel() {
  return (
    <div className="w-[420px] flex flex-col gap-10 p-10 pl-0 h-full overflow-hidden reveal-light" style={{ animationDelay: '0.2s' }}>
      <header className="space-y-2">
        <h3 className="text-3xl font-black tracking-tighter text-slate-900 italic">Core_Intelligence</h3>
        <p className="hud-label-light">Cluster // Alpha_Sync</p>
      </header>

      {/* Crystal Visual Card */}
      <div className="relative h-64 prism-node rounded-[40px] overflow-hidden group shadow-xl">
         <img 
           src="ethereal_prism_core.png" 
           className="w-full h-full object-cover opacity-80 scale-150 group-hover:scale-125 transition-transform duration-[5s]" 
           alt="Crystal Core"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" />
         <div className="absolute bottom-6 left-8">
            <div className="hud-label-light text-slate-900">Core_Status</div>
            <div className="text-lg font-bold">READY_TO_EMIT</div>
         </div>
      </div>

      {/* Data Stream */}
      <div className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar">
         {items.map((item, i) => (
           <div key={i} className="prism-node p-8 rounded-[36px] space-y-5 group relative cursor-pointer hover:shadow-2xl transition-all">
              <div className="flex justify-between items-center">
                 <span className="hud-label-light text-prism-magenta">{item.title}</span>
                 <span className="text-[10px] font-mono text-slate-300">ID_{item.id}</span>
              </div>
              <p className="text-base text-slate-500 font-light leading-relaxed">
                 {item.content}
              </p>
              <div className="pt-2">
                 <button className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-900 border-b border-slate-900 pb-1 hover:text-prism-magenta hover:border-prism-magenta transition-colors">
                    EXPAND_NODE
                 </button>
              </div>
           </div>
         ))}
      </div>

      <ProcessingGraph />
    </div>
  );
}
