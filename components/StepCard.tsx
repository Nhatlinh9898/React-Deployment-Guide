import React from 'react';
import { DeployStep } from '../types';
import { ChevronRight, Terminal } from 'lucide-react';

interface StepCardProps {
  step: DeployStep;
  index: number;
}

export const StepCard: React.FC<StepCardProps> = ({ step, index }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
          {index + 1}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
          <p className="text-slate-300 mb-4 leading-relaxed">{step.description}</p>
          
          {step.codeSnippet && (
            <div className="bg-slate-950 rounded-lg p-4 mb-4 border border-slate-700 font-mono text-sm text-green-400 overflow-x-auto flex items-start gap-2">
              <Terminal size={16} className="mt-1 flex-shrink-0 opacity-50" />
              <pre>{step.codeSnippet}</pre>
            </div>
          )}

          <div className="space-y-2">
            {step.details.map((detail, idx) => (
              <div key={idx} className="flex items-center text-sm text-slate-400">
                <ChevronRight size={16} className="mr-2 text-blue-400" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};