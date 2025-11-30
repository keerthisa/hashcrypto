import React, { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, Loader2, Copy } from 'lucide-react';
import { HashAlgorithm } from '../types';
import { computeFileHash } from '../services/hashService';

const FileHasher: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>(HashAlgorithm.SHA256);
  const [hash, setHash] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (selectedFile: File, algo: HashAlgorithm) => {
    setLoading(true);
    setHash('');
    try {
      const result = await computeFileHash(selectedFile, algo);
      setHash(result);
    } catch (error) {
      console.error(error);
      alert("Error processing file.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      processFile(selected, algorithm);
    }
  };

  const handleAlgoChange = (algo: HashAlgorithm) => {
    setAlgorithm(algo);
    if (file) {
      processFile(file, algo);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selected = e.dataTransfer.files[0];
      setFile(selected);
      processFile(selected, algorithm);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-slate-850 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <span className="bg-blue-500/10 text-blue-400 p-2 rounded-lg mr-3">
            <UploadCloud className="w-6 h-6" />
          </span>
          File Hashing
        </h2>

        <div 
          className="border-2 border-dashed border-slate-700 bg-slate-900/50 rounded-xl p-8 text-center transition-colors hover:border-blue-500/50 hover:bg-slate-900"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange} 
            className="hidden" 
          />
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="p-4 bg-slate-800 rounded-full text-slate-400">
              {file ? <FileIcon className="w-8 h-8 text-blue-400" /> : <UploadCloud className="w-8 h-8" />}
            </div>
            
            <div className="space-y-1">
              {file ? (
                <>
                  <p className="text-lg font-medium text-white">{file.name}</p>
                  <p className="text-sm text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
                </>
              ) : (
                <>
                  <p className="text-lg font-medium text-slate-300">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="text-blue-400 hover:text-blue-300 hover:underline"
                    >
                      Click to upload
                    </button>
                    {' '}or drag and drop
                  </p>
                  <p className="text-sm text-slate-500">Any file type supported</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">
           {/* Algorithm Selector */}
           <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Algorithm</label>
              <div className="flex flex-wrap gap-2">
                {Object.values(HashAlgorithm).map((algo) => (
                  <button
                    key={algo}
                    onClick={() => handleAlgoChange(algo)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      algorithm === algo
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-400">File Hash</label>
              <div className="relative">
                <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm text-blue-400 break-all min-h-[5rem] flex items-center">
                  {loading ? (
                    <span className="flex items-center text-slate-400">
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Computing hash...
                    </span>
                  ) : hash ? (
                    hash
                  ) : (
                    <span className="text-slate-600 italic">Upload a file to see its hash</span>
                  )}
                </div>
                {hash && !loading && (
                   <button
                   onClick={() => navigator.clipboard.writeText(hash)}
                   className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                   title="Copy to clipboard"
                 >
                   <Copy className="w-4 h-4" />
                 </button>
                )}
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FileHasher;