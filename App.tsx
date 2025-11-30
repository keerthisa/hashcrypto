import React, { useState } from 'react';
import { ShieldCheck, FileKey, MessageSquare, Scale, Terminal } from 'lucide-react';
import TextHasher from './components/TextHasher';
import FileHasher from './components/FileHasher';
import Comparator from './components/Comparator';
import AITutor from './components/AITutor';
import { TabView } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.TEXT_HASHER);

  const renderContent = () => {
    switch (activeTab) {
      case TabView.TEXT_HASHER:
        return <TextHasher />;
      case TabView.FILE_HASHER:
        return <FileHasher />;
      case TabView.COMPARATOR:
        return <Comparator />;
      case TabView.AI_TUTOR:
        return <AITutor />;
      default:
        return <TextHasher />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-600/20">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                CipherScope
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <span className="text-xs font-mono text-slate-500 flex items-center">
                <Terminal className="w-3 h-3 mr-1" /> v1.0.0
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-2">
              <button
                onClick={() => setActiveTab(TabView.TEXT_HASHER)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  activeTab === TabView.TEXT_HASHER 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Terminal className="w-5 h-5" />
                <span>Text Hasher</span>
              </button>
              
              <button
                onClick={() => setActiveTab(TabView.FILE_HASHER)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  activeTab === TabView.FILE_HASHER 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <FileKey className="w-5 h-5" />
                <span>File Hasher</span>
              </button>

              <button
                onClick={() => setActiveTab(TabView.COMPARATOR)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  activeTab === TabView.COMPARATOR 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Scale className="w-5 h-5" />
                <span>Comparator</span>
              </button>

              <div className="pt-4 pb-2">
                <div className="h-px bg-slate-800 mx-4"></div>
              </div>

              <button
                onClick={() => setActiveTab(TabView.AI_TUTOR)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  activeTab === TabView.AI_TUTOR 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white group'
                }`}
              >
                <MessageSquare className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <div className="flex flex-col items-start">
                  <span>AI Assistant</span>
                  <span className="text-[10px] text-slate-500 group-hover:text-purple-300">Powered by Gemini</span>
                </div>
              </button>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
             {renderContent()}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;