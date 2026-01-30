import React, { useRef, useEffect } from 'react';
import { FolderTree, Key, FileCode, Server, Box, FileCog, Terminal, Folder, ArrowRight, Check, Copy, Lock, FileJson, Settings, BrainCircuit, Link } from 'lucide-react';
import { ActiveFileTab, GeneratorConfig, UserTier } from '../../types';

interface FileViewerProps {
  activeFile: ActiveFileTab;
  setActiveFile: (tab: ActiveFileTab) => void;
  config: GeneratorConfig;
  content: string;
  logs: string[];
  isDeploying: boolean;
  userTier: UserTier;
  onCopy: (content: string, type: string) => void;
  onUpgradeRequest: () => void;
  copiedTab: string | null;
}

export const FileViewer: React.FC<FileViewerProps> = ({ 
  activeFile, setActiveFile, config, content, logs, isDeploying, userTier, onCopy, onUpgradeRequest, copiedTab 
}) => {
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeFile === 'console') {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, activeFile]);

  // Tab definitions
  const tabs = [
    { id: 'structure', label: 'Cấu trúc', icon: FolderTree, color: 'text-indigo-400' },
    { id: 'auth', label: 'auth.tsx', icon: Key, color: 'text-purple-400' }, 
    { id: 'nginx', label: 'nginx.conf', icon: FileCode, color: 'text-blue-400' },
    { id: 'docker', label: 'compose.yml', icon: Server, color: 'text-blue-400' },
    
    // Conditionally Render AI/Blockchain Tabs
    ...(config.enableAI ? [
        { id: 'python', label: 'service.py', icon: BrainCircuit, color: 'text-pink-400' },
        { id: 'dockerai', label: 'Dockerfile.ai', icon: Box, color: 'text-pink-300' }
    ] : []),
    
    ...(config.enableBlockchain ? [
        { id: 'blockchain', label: 'chain.js', icon: Link, color: 'text-cyan-400' }
    ] : []),

    { id: 'env', label: '.env', icon: FileCode, color: 'text-gray-400' },
    { id: 'dockerfile', label: 'Dockerfile', icon: Box, color: 'text-orange-400' },
    { id: 'install', label: 'install.sh', icon: FileCog, color: 'text-yellow-400' },
    { id: 'console', label: 'Terminal', icon: Terminal, color: 'text-green-400' }, 
  ];

  return (
    <div className="flex flex-col h-full min-h-[500px] bg-slate-900 rounded-xl border border-slate-700 shadow-2xl overflow-hidden sticky top-24">
        {/* Tabs */}
        <div className="flex items-center bg-slate-950 border-b border-slate-800 overflow-x-auto no-scrollbar">
            {tabs.map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveFile(tab.id as ActiveFileTab)}
                className={`flex items-center gap-2 px-4 py-4 text-xs font-bold uppercase tracking-wider border-r border-slate-800 hover:bg-slate-900 transition-colors whitespace-nowrap ${
                activeFile === tab.id 
                    ? `bg-slate-800 ${tab.color} border-b-2 border-b-current` 
                    : 'text-slate-500'
                }`}
            >
                <tab.icon size={14} />
                {tab.label}
            </button>
            ))}
        </div>
        
        <div className="relative flex-1 p-0 overflow-hidden group">
            <div className={`w-full h-full relative ${userTier !== 'premium' && activeFile !== 'console' && activeFile !== 'structure' ? 'select-none' : ''}`} onContextMenu={(e) => userTier !== 'premium' && activeFile !== 'console' && activeFile !== 'structure' && e.preventDefault()}>
            
            {activeFile === 'structure' ? (
                // --- PROJECT STRUCTURE VISUALIZER ---
                <div className="w-full h-full bg-slate-900 p-8 overflow-y-auto">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                        <FolderTree size={20} className="text-indigo-400"/> Vị trí đặt file
                    </h4>
                    <p className="text-xs text-slate-400 mb-6 italic">Đây là cấu trúc thư mục trên máy của bạn. Hãy tạo các file được sinh ra (bên phải) vào đúng vị trí tương ứng:</p>
                    
                    <div className="font-mono text-sm space-y-3 pl-2">
                        {/* Root */}
                        <div className="flex items-center text-blue-400 font-bold">
                            <Folder size={18} className="mr-2 fill-blue-900/50"/> {config.projectName || 'my-app'}/
                        </div>
                        
                        {/* Tree Body */}
                        <div className="pl-6 border-l-2 border-slate-700 ml-2.5 space-y-4 pt-2">
                            
                            {/* Existing Source */}
                            <div className="relative opacity-70">
                                <div className="flex items-center text-green-400">
                                    <Folder size={16} className="mr-2"/> src/ <span className="text-slate-500 text-[10px] ml-2 font-sans border border-slate-700 rounded px-1">Source Code</span>
                                </div>
                                
                                {/* Inner Src */}
                                <div className="pl-6 border-l border-slate-700 ml-2 space-y-3 pt-2 mt-1">
                                    {config.enableAuth && (
                                        <div className="group flex items-center text-purple-400 bg-purple-900/10 p-1 rounded -ml-1 border border-purple-500/20">
                                            <FileCode size={14} className="mr-2"/> context/AuthContext.tsx 
                                            <div className="ml-auto flex items-center gap-1 text-[10px] bg-purple-600 text-white px-2 py-0.5 rounded-full animate-pulse shadow-lg shadow-purple-500/20">
                                            <ArrowRight size={10} /> auth.tsx
                                            </div>
                                        </div>
                                    )}
                                    {config.enableBlockchain && (
                                         <div className="group flex items-center text-cyan-400 bg-cyan-900/10 p-1 rounded -ml-1 border border-cyan-500/20">
                                            <Link size={14} className="mr-2"/> utils/blockchain.js
                                            <div className="ml-auto flex items-center gap-1 text-[10px] bg-cyan-600 text-white px-2 py-0.5 rounded-full shadow-lg shadow-cyan-500/20">
                                            <ArrowRight size={10} /> chain.js
                                            </div>
                                        </div>
                                    )}
                                    <div className="text-slate-600 text-xs flex items-center"><FileCode size={14} className="mr-2"/> App.tsx</div>
                                </div>
                            </div>
                            
                            {/* AI Service Folder */}
                            {config.enableAI && (
                                <div className="mt-2 relative">
                                    <div className="flex items-center text-pink-400 font-bold">
                                        <Folder size={16} className="mr-2 fill-pink-900/50"/> ai_service/
                                    </div>
                                    <div className="pl-6 border-l border-slate-700 ml-2 space-y-2 pt-2">
                                        <div className="flex items-center text-pink-300">
                                            <BrainCircuit size={14} className="mr-2"/> service.py <span className="text-slate-500 text-[10px] ml-auto">← service.py</span>
                                        </div>
                                        <div className="flex items-center text-pink-300">
                                            <Box size={14} className="mr-2"/> Dockerfile <span className="text-slate-500 text-[10px] ml-auto">← Dockerfile.ai</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Generated Files Root */}
                            <div className="space-y-2 mt-2 pt-2 border-t border-slate-800">
                                <div className="flex items-center text-blue-300 bg-blue-900/10 p-1 rounded -ml-1 border border-blue-500/20">
                                    <Server size={14} className="mr-2"/> docker-compose.yml <span className="text-slate-400 text-[10px] ml-auto">Tab [compose.yml]</span>
                                </div>
                                <div className="flex items-center text-blue-200 bg-blue-900/10 p-1 rounded -ml-1 border border-blue-500/20">
                                    <Settings size={14} className="mr-2"/> nginx.conf <span className="text-slate-400 text-[10px] ml-auto">Tab [nginx.conf]</span>
                                </div>
                                <div className="flex items-center text-orange-400 bg-orange-900/10 p-1 rounded -ml-1 border border-orange-500/20">
                                    <Box size={14} className="mr-2"/> Dockerfile <span className="text-slate-400 text-[10px] ml-auto">Tab [Dockerfile]</span>
                                </div>
                                <div className="flex items-center text-yellow-400 bg-yellow-900/10 p-1 rounded -ml-1 font-bold border border-yellow-500/20">
                                    <FileCog size={14} className="mr-2"/> install.sh <span className="text-yellow-600 text-[10px] ml-auto uppercase">← RUN THIS</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : activeFile === 'console' ? (
                // --- CONSOLE ---
                <div className="w-full h-full bg-black p-4 font-mono text-sm overflow-y-auto">
                    {logs.length === 0 && !isDeploying ? (
                        <div className="text-slate-500 italic">Ready to generate system...</div>
                    ) : (
                        logs.map((log, idx) => (
                            <div key={idx} className="mb-1 text-green-400 break-words">
                                <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
                                {log}
                            </div>
                        ))
                    )}
                    <div ref={logsEndRef} />
                </div>
            ) : (
                // --- CODE EDITOR ---
                <textarea
                    readOnly
                    value={content}
                    className={`w-full h-full bg-slate-900 font-mono text-sm p-6 resize-none outline-none leading-relaxed ${
                        activeFile === 'auth' ? 'text-purple-300' :
                        activeFile === 'python' ? 'text-pink-300' :
                        activeFile === 'blockchain' ? 'text-cyan-300' :
                        activeFile === 'env' ? 'text-gray-300' : 'text-slate-300'
                    } ${userTier !== 'premium' ? 'cursor-default pointer-events-none' : ''}`}
                />
            )}
            
            {/* Overlay for non-premium */}
            {userTier !== 'premium' && activeFile !== 'console' && activeFile !== 'structure' && (
                <div className="absolute inset-0 bg-transparent z-10 pointer-events-auto" onClick={onUpgradeRequest}></div>
            )}
            </div>
            
            {/* Copy Button */}
            {activeFile !== 'console' && activeFile !== 'structure' && (
                <button onClick={() => onCopy(content, activeFile)} className={`absolute top-4 right-4 p-2 rounded-lg shadow-lg border transition-all flex items-center gap-2 z-20 ${userTier === 'premium' ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 opacity-0 group-hover:opacity-100' : 'bg-red-900/80 border-red-700 text-red-200'}`}>
                    {copiedTab === activeFile ? <Check size={18} className="text-green-400" /> : userTier === 'premium' ? <><Copy size={18} /><span className="text-xs">Copy</span></> : <><Lock size={16} /><span className="text-xs font-bold">Locked</span></>}
                </button>
            )}
        </div>
    </div>
  );
};