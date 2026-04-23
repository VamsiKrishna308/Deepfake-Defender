import React, { useState } from 'react';
import { Shield, Activity, Image as ImageIcon, Video, Camera, Layers } from 'lucide-react';
import UploadSection from './components/UploadSection';
import Dashboard from './components/Dashboard';
import BatchAnalysis from './components/BatchAnalysis';
import LiveCamera from './components/LiveCamera';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-900 flex flex-col fixed inset-y-0 z-50">
        <div className="flex items-center gap-3 p-6 border-b border-gray-800">
          <Shield className="w-8 h-8 text-blue-500 flex-shrink-0" />
          <span className="font-bold text-lg tracking-wide bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            DeepFake Defender
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 mt-2 px-2">Analytics</div>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'dashboard' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
            }`}
          >
            <Activity className="w-5 h-5" />
            Dashboard
          </button>
          
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 mt-8 px-2">Analysis Modules</div>
          
          <button
            onClick={() => setActiveTab('single-image')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'single-image' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
            }`}
          >
            <ImageIcon className="w-5 h-5" />
            Single Image
          </button>

          <button
            onClick={() => setActiveTab('batch-image')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'batch-image' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
            }`}
          >
            <Layers className="w-5 h-5" />
            Batch Image
          </button>

          <button
            onClick={() => setActiveTab('video')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'video' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
            }`}
          >
            <Video className="w-5 h-5" />
            Video Analysis
          </button>
          
          <button
            onClick={() => setActiveTab('live-camera')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative overflow-hidden group ${
              activeTab === 'live-camera' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
            }`}
          >
            {activeTab === 'live-camera' && (
               <div className="absolute top-0 right-0 p-1">
                 <span className="flex h-2 w-2 relative">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                 </span>
               </div>
            )}
            <Camera className={`w-5 h-5 ${activeTab === 'live-camera' ? 'text-red-400' : ''}`} />
            Live Camera
          </button>

        </nav>
        
        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
            <p className="text-xs text-gray-400">Model Engine</p>
            <p className="text-sm font-semibold text-green-400 flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              CNN + ViT Online
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'single-image' && <UploadSection mode="image" />}
        {activeTab === 'batch-image' && <BatchAnalysis />}
        {activeTab === 'video' && <UploadSection mode="video" />}
        {activeTab === 'live-camera' && <LiveCamera isActive={activeTab === 'live-camera'} />}
      </main>
    </div>
  );
}

export default App;
