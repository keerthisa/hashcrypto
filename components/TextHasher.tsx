import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, ArrowRight } from 'lucide-react';
import { HashAlgorithm } from '../types';
import { computeHash } from '../services/hashService';

const TextHasher: React.FC = () => {
  const [input, setInput] = useState('');
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>(HashAlgorithm.SHA256);
  const [hash, setHash] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (input) {
      setHash(computeHash(input, algorithm));
    } else {
      setHash('');
    }
  }, [input, algorithm]);

  const handleCopy = () => {
    if (hash) {
      navigator.clipboard.writeText(hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-slate-850 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <span className="bg-indigo-500/10 text-indigo-400 p-2 rounded-lg mr-3">
            <RefreshCw className="w-6 h-6" />
          </span>
          Text Hashing
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-400">Input Text</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type something to hash..."
              className="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm"
            />
          </div>

          {/* Controls & Output */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Algorithm</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(HashAlgorithm).map((algo) => (
                  <button
                    key={algo}
                    onClick={() => setAlgorithm(algo)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      algorithm === algo
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-400">Calculated Hash</label>
              <div className="relative group">
                <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm text-emerald-400 break-all min-h-[5rem] flex items-center">
                  {hash || <span className="text-slate-600 italic">Waiting for input...</span>}
                </div>
                {hash && (
                  <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                    title="Copy to clipboard"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                )}
              </div>
              {copied && <p className="text-xs text-emerald-500 text-right">Copied to clipboard!</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-850 p-4 rounded-xl border border-slate-800">
          <h3 className="text-slate-200 font-semibold mb-2 text-sm">Real-time Processing</h3>
          <p className="text-slate-400 text-xs">Hashes are computed instantly as you type using standard client-side libraries.</p>
        </div>
        <div className="bg-slate-850 p-4 rounded-xl border border-slate-800">
          <h3 className="text-slate-200 font-semibold mb-2 text-sm">Secure & Private</h3>
          <p className="text-slate-400 text-xs">Your data never leaves your browser. All computations happen locally.</p>
        </div>
        <div className="bg-slate-850 p-4 rounded-xl border border-slate-800">
          <h3 className="text-slate-200 font-semibold mb-2 text-sm">Multiple Algorithms</h3>
          <p className="text-slate-400 text-xs">Support for legacy (MD5, SHA1) and modern secure standards (SHA256, SHA512).</p>
        </div>
      </div>
    </div>
  );
};

export default TextHasher;