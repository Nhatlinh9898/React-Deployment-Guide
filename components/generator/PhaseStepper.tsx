import React from 'react';
import { PlayCircle, Globe, GitBranch } from 'lucide-react';
import { Phase } from '../../types';

interface PhaseStepperProps {
  currentPhase: Phase;
  onPhaseChange: (phase: Phase) => void;
}

export const PhaseStepper: React.FC<PhaseStepperProps> = ({ currentPhase, onPhaseChange }) => {
  return (
    <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-lg">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-800 -z-0"></div>
        <div 
          className="absolute left-0 top-1/2 h-1 bg-blue-600 -z-0 transition-all duration-500"
          style={{ width: currentPhase === 1 ? '15%' : currentPhase === 2 ? '50%' : '100%' }}
        ></div>
        {[
          { p: 1, icon: PlayCircle, label: '1. Test Local' },
          { p: 2, icon: Globe, label: '2. Deploy Prod' },
          { p: 3, icon: GitBranch, label: '3. Upgrade Ver' }
        ].map((item) => (
          <div 
            key={item.p} 
            className={`relative z-10 flex flex-col items-center gap-2 cursor-pointer ${currentPhase >= item.p ? 'opacity-100' : 'opacity-50'}`} 
            onClick={() => onPhaseChange(item.p as Phase)}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-colors ${currentPhase >= item.p ? 'bg-slate-900 border-blue-600 text-blue-500' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
              <item.icon size={20} />
            </div>
            <span className={`text-xs font-bold ${currentPhase === item.p ? 'text-blue-400' : 'text-slate-400'}`}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};