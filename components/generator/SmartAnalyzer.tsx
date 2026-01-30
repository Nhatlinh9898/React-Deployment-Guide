import React, { useState } from 'react';
import { BrainCircuit, RefreshCcw, Search, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { GeneratorConfig, Framework } from '../../types';

interface SmartAnalyzerProps {
  onConfigUpdate: (updates: Partial<GeneratorConfig>) => void;
}

export const SmartAnalyzer: React.FC<SmartAnalyzerProps> = ({ onConfigUpdate }) => {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      try {
        const pkg = JSON.parse(input);
        const deps = { ...pkg.dependencies, ...pkg.devDependencies };
        const scripts = pkg.scripts || {};
        
        let detectedFramework: Framework = 'custom';
        let detectedBuild = 'npm run build';
        let detectedOutput = 'dist';

        // Detect Framework
        if (deps['vite']) {
           detectedFramework = 'vite';
           detectedOutput = 'dist';
        } else if (deps['next']) {
           detectedFramework = 'next';
           detectedOutput = 'out'; 
        } else if (deps['react-scripts']) {
           detectedFramework = 'cra';
           detectedOutput = 'build';
        }

        // Detect Build Command
        if (scripts['build']) {
           detectedBuild = 'npm run build';
        }

        onConfigUpdate({
          projectName: pkg.name || 'my-app',
          framework: detectedFramework,
          buildCommand: detectedBuild,
          outputDir: detectedOutput
        });
        
        setResult(`Đã phát hiện: ${detectedFramework.toUpperCase()} | Output: /${detectedOutput}`);

      } catch (e) {
        setResult("Lỗi: JSON không hợp lệ. Hãy copy toàn bộ nội dung package.json.");
      } finally {
        setIsAnalyzing(false);
      }
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 p-5 rounded-xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
        <BrainCircuit size={64} className="text-indigo-400" />
        </div>
        <h3 className="text-sm font-bold text-indigo-300 mb-3 uppercase tracking-wider flex items-center gap-2">
        <BrainCircuit size={16} /> Phân Tích Code Tự Động
        </h3>
        <p className="text-xs text-slate-400 mb-3">Copy nội dung file <code>package.json</code> của bạn và dán vào đây để hệ thống tự động nhận diện Framework và cấu hình Build.</p>
        
        <div className="relative">
        <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{ "name": "my-app", "dependencies": { "react": "^18.0.0", "vite": "^4.0.0" } ... }'
            className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-xs font-mono text-slate-300 h-24 focus:ring-1 focus:ring-indigo-500 outline-none resize-none"
        />
        <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !input}
            className="absolute bottom-2 right-2 bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-md shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
            {isAnalyzing ? <RefreshCcw size={16} className="animate-spin" /> : <Search size={16} />}
        </button>
        </div>
        
        {result && (
        <div className={`mt-3 text-xs font-bold p-2 rounded border flex items-center gap-2 ${result.includes('Lỗi') ? 'bg-red-900/20 text-red-400 border-red-900/50' : 'bg-green-900/20 text-green-400 border-green-900/50'}`}>
            {result.includes('Lỗi') ? <AlertTriangle size={14}/> : <CheckCircle2 size={14}/>}
            {result}
        </div>
        )}
    </div>
  );
};