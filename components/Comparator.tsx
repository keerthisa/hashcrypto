import React, { useState } from 'react';
import { GitCompare, CheckCircle2, XCircle } from 'lucide-react';
import { HashAlgorithm } from '../types';
import { computeHash } from '../services/hashService';

const Comparator: React.FC = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetHash, setTargetHash] = useState('');
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>(HashAlgorithm.SHA256);

  const computedHash = sourceText ? computeHash(sourceText, algorithm) : '';
  const isMatch = computedHash && targetHash && computedHash.toLowerCase() === targetHash.toLowerCase().trim();
  const isEmpty = !sourceText || !targetHash;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-slate-850 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <span className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg mr-3">
            <GitCompare className="w-6 h-6" />
          </span>
          Hash Comparator
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Inputs */}
           <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-400">1. Source Text</label>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Enter the original text..."
                className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-400">2. Target Hash (to verify against)</label>
              <input
                type="text"
                value={targetHash}
                onChange={(e) => setTargetHash(e.target.value)}
                placeholder="Paste the hash here..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Algorithm</label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value as HashAlgorithm)}
                className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {Object.values(HashAlgorithm).map(algo => (
                  <option key={algo} value={algo}>{algo}</option>
                ))}
              </select>
            </div>
           </div>

           {/* Result Panel */}
           <div className="flex flex-col justify-center">
              <div className={`
                w-full p-8 rounded-2xl border-2 flex flex-col items-center justify-center space-y-4 text-center transition-all duration-500
                ${isEmpty ? 'border-slate-800 bg-slate-900/50' : 
                  isMatch ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-rose-500/50 bg-rose-500/10'}
              `}>
                 {isEmpty ? (
                   <>
                     <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-600">
                       <GitCompare className="w-8 h-8" />
                     </div>
                     <div>
                       <h3 className="text-xl font-bold text-slate-400">Ready to Compare</h3>
                       <p className="text-slate-500 text-sm mt-1">Enter source text and a target hash.</p>
                     </div>
                   </>
                 ) : isMatch ? (
                    <>
                      <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 animate-bounce-short">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-emerald-400">Match Confirmed!</h3>
                        <p className="text-emerald-500/70 text-sm mt-1">The source text produces exactly the target hash.</p>
                      </div>
                    </>
                 ) : (
                    <>
                      <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400">
                        <XCircle className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-rose-400">No Match</h3>
                        <p className="text-rose-500/70 text-sm mt-1">The hashes do not match. The content may be different.</p>
                      </div>
                    </>
                 )}
              </div>

              {!isEmpty && (
                 <div className="mt-6 space-y-2">
                   <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Computed Source Hash</div>
                   <div className="font-mono text-xs text-slate-400 bg-slate-950 p-3 rounded-lg break-all border border-slate-800">
                     {computedHash}
                   </div>
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Comparator;