import React from 'react';
import { Settings, ShieldCheck, Lock, RefreshCcw, Fingerprint, Database, BrainCircuit, Cpu, Link, Wifi } from 'lucide-react';
import { GeneratorConfig, Framework, AIFramework } from '../../types';

interface ConfigFormProps {
  config: GeneratorConfig;
  setConfig: React.Dispatch<React.SetStateAction<GeneratorConfig>>;
}

export const ConfigForm: React.FC<ConfigFormProps> = ({ config, setConfig }) => {
  const handleFrameworkChange = (fw: Framework) => {
    let newConfig = { ...config, framework: fw };
    if (fw === 'vite') {
        newConfig.buildCommand = 'npm run build';
        newConfig.outputDir = 'dist';
    } else if (fw === 'cra') {
        newConfig.buildCommand = 'npm run build';
        newConfig.outputDir = 'build';
    } else if (fw === 'next') {
        newConfig.buildCommand = 'npm run build'; 
        newConfig.outputDir = 'out';
    }
    setConfig(newConfig);
  };

  return (
    <>
      {/* Identity & Framework */}
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md">
        <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
          <Settings size={16} /> Cấu hình thủ công
        </h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Project Name</label>
              <input type="text" value={config.projectName} onChange={(e) => setConfig({...config, projectName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Framework</label>
              <select value={config.framework} onChange={(e) => handleFrameworkChange(e.target.value as Framework)} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm">
                  <option value="vite">React (Vite)</option>
                  <option value="cra">React (CRA)</option>
                  <option value="next">Next.js</option>
              </select>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Build Command</label>
                <input type="text" value={config.buildCommand} onChange={(e) => setConfig({...config, buildCommand: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-green-400 text-sm font-mono" />
            </div>
            <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Output Dir</label>
                <input type="text" value={config.outputDir} onChange={(e) => setConfig({...config, outputDir: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-yellow-400 text-sm font-mono" />
            </div>
        </div>
      </div>

      {/* ADVANCED MODULES: AI & BLOCKCHAIN */}
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md border-l-4 border-l-pink-500">
         <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
          <Cpu size={16} className="text-pink-400"/> Advanced Modules (AI & Web3)
        </h3>

        <div className="space-y-4">
           {/* AI Toggle */}
           <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
               <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                     <BrainCircuit size={18} className="text-pink-400" />
                     <span className="text-sm text-slate-200 font-bold">AI / Machine Learning Service</span>
                  </div>
                  <input type="checkbox" checked={config.enableAI} onChange={(e) => setConfig({...config, enableAI: e.target.checked})} className="w-4 h-4 accent-pink-500" />
               </div>
               
               {config.enableAI && (
                  <div className="ml-6 mt-2 animate-in fade-in slide-in-from-top-1">
                      <label className="block text-xs text-slate-400 mb-1">Select Framework (Python)</label>
                      <select 
                        value={config.aiFramework} 
                        onChange={(e) => setConfig({...config, aiFramework: e.target.value as AIFramework})}
                        className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white"
                      >
                          <option value="tensorflow">TensorFlow / Keras</option>
                          <option value="pytorch">PyTorch</option>
                          <option value="sklearn">Scikit-learn (Lightweight)</option>
                          <option value="external">External API Proxy</option>
                      </select>
                  </div>
               )}
           </div>

           {/* Blockchain Toggle */}
           <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2">
                 <Link size={18} className="text-cyan-400" />
                 <div className="flex flex-col">
                    <span className="text-sm text-slate-200 font-bold">Blockchain Node Core</span>
                    <span className="text-[10px] text-slate-500">SHA-256 PoW Miner & Validator</span>
                 </div>
              </div>
              <input type="checkbox" checked={config.enableBlockchain} onChange={(e) => setConfig({...config, enableBlockchain: e.target.checked})} className="w-4 h-4 accent-cyan-500" />
           </div>

           {/* PWA Toggle */}
           <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2">
                 <Wifi size={18} className="text-yellow-400" />
                 <div className="flex flex-col">
                    <span className="text-sm text-slate-200 font-bold">PWA / Offline Mode</span>
                    <span className="text-[10px] text-slate-500">Service Worker & Manifest</span>
                 </div>
              </div>
              <input type="checkbox" checked={config.enablePWA} onChange={(e) => setConfig({...config, enablePWA: e.target.checked})} className="w-4 h-4 accent-yellow-500" />
           </div>
        </div>
      </div>

      {/* SECURITY & AUTHENTICATION */}
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md border-l-4 border-l-purple-500">
          <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck size={16} className="text-purple-400"/> Security & Auth
        </h3>
        
        <div className="space-y-3">
            <div className="flex items-center justify-between p-2 bg-slate-900 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2">
                  <Lock size={16} className="text-blue-400" />
                  <span className="text-sm text-slate-200">Enable Auth (JWT)</span>
              </div>
              <input type="checkbox" checked={config.enableAuth} onChange={(e) => setConfig({...config, enableAuth: e.target.checked})} className="w-4 h-4" />
            </div>

            {config.enableAuth && (
                <div className="flex items-center justify-between p-2 bg-slate-900 rounded-lg border border-slate-700 ml-4 border-l-4 border-l-blue-600">
                  <div className="flex items-center gap-2">
                      <RefreshCcw size={16} className="text-green-400" />
                      <span className="text-sm text-slate-200">Auto Refresh Token (Axios)</span>
                  </div>
                  <input type="checkbox" checked={config.enableRefreshToken} onChange={(e) => setConfig({...config, enableRefreshToken: e.target.checked})} className="w-4 h-4" />
                </div>
            )}

            <div className="flex items-center justify-between p-2 bg-slate-900 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2">
                  <Fingerprint size={16} className="text-red-400" />
                  <span className="text-sm text-slate-200">Security Headers (CSP, XSS)</span>
              </div>
              <input type="checkbox" checked={config.enableSecurityHeaders} onChange={(e) => setConfig({...config, enableSecurityHeaders: e.target.checked})} className="w-4 h-4" />
            </div>
        </div>
      </div>

      {/* Database & Hosting */}
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md">
          <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center gap-2">
          <Database size={16} /> Data & Hosting
        </h3>
        <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="Domain (e.g. app.com)" value={config.domain} onChange={(e) => setConfig({...config, domain: e.target.value})} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
            <input type="text" placeholder="Prod Port (e.g. 80)" value={config.prodPort} onChange={(e) => setConfig({...config, prodPort: e.target.value})} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
            <input type="text" placeholder="DB Host" value={config.dbHost} onChange={(e) => setConfig({...config, dbHost: e.target.value})} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
            <input type="text" placeholder="DB User" value={config.dbUser} onChange={(e) => setConfig({...config, dbUser: e.target.value})} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
            <input type="password" placeholder="DB Pass" value={config.dbPass} onChange={(e) => setConfig({...config, dbPass: e.target.value})} className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm" />
        </div>
      </div>
    </>
  );
};