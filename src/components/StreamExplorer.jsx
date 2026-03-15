import React from 'react';

const streams = [
  { id: 'NODE_01', type: 'NEURAL_LINK', status: 'ACTIVE', load: '12%' },
  { id: 'NODE_02', type: 'SYNT_FLOW', status: 'SYNCING', load: '45%' },
  { id: 'NODE_03', type: 'PRISM_CORE', status: 'STANDBY', load: '2%' },
  { id: 'NODE_04', type: 'DATA_SHARD', status: 'ACTIVE', load: '88%' },
  { id: 'NODE_05', type: 'ETH_MIRROR', status: 'ACTIVE', load: '19%' },
  { id: 'NODE_06', type: 'VOID_SYNC', status: 'ERROR', load: '0%' },
];

export default function StreamExplorer() {
  const [syncingNodes, setSyncingNodes] = useState(new Set());

  const handleConnect = (id) => {
    setSyncingNodes(prev => new Set(prev).add(id));
    setTimeout(() => {
      setSyncingNodes(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col p-10 gap-10 overflow-hidden bg-white/20">
      <header className="flex justify-between items-end">
        <div className="space-y-1">
          <h2 className="hud-label-light">Data // Explorer</h2>
          <div className="text-4xl font-black tracking-tight text-slate-900 italic">Prism_Stream_Grid</div>
        </div>
        <div className="flex gap-4">
           <button className="chrome-btn px-6 py-3 scale-90">RESCAN_NETWORK</button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-3 gap-8 overflow-y-auto pr-4 custom-scrollbar">
        {streams.map((stream, i) => (
          <div key={i} className="prism-node p-8 rounded-[40px] flex flex-col gap-6 group hover:translate-y-[-8px] transition-all">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-xs">
                  {stream.id.split('_')[1]}
               </div>
               <div className={`hud-label-light ${stream.status === 'ERROR' ? 'text-prism-magenta' : 'text-slate-400'}`}>
                  {syncingNodes.has(stream.id) ? 'SYNCING...' : stream.status}
               </div>
            </div>

            <div className="space-y-2">
               <div className="text-xl font-black tracking-tight text-slate-900">{stream.type}</div>
               <div className="text-sm font-light text-slate-500">Distributed neural node operating on shard {stream.id}.</div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-center">
               <div>
                  <div className="hud-label-light">Load</div>
                  <div className="hud-value-light">{stream.load}</div>
               </div>
               <button 
                 onClick={() => handleConnect(stream.id)}
                 disabled={syncingNodes.has(stream.id)}
                 className={`font-black text-[10px] tracking-[0.2em] transition-all ${syncingNodes.has(stream.id) ? 'text-slate-300' : 'text-prism-cyan hover:scale-110'}`}
               >
                  {syncingNodes.has(stream.id) ? 'ESTABLISHING...' : 'CONNECT_NODE'}
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
