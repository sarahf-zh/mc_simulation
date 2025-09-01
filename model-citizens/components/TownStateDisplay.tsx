import React from 'react';
import type { TownState } from '../types';

interface TownStateDisplayProps {
  townState: TownState;
}

const ProgressBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between items-baseline mb-1">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <span className="text-lg font-bold text-white">{value}%</span>
    </div>
    <div className="w-full bg-slate-700 rounded-full h-2.5">
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${value}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      ></div>
    </div>
  </div>
);

const TownStateDisplay: React.FC<TownStateDisplayProps> = ({ townState }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-xl font-bold text-white mb-4">Town Status</h2>
      <div className="space-y-4">
        <ProgressBar label="Public Order" value={townState.publicOrder} color="bg-yellow-500" />
        <ProgressBar label="Infrastructure Damage" value={townState.infrastructureDamage} color="bg-red-500" />
        <ProgressBar label="Public Panic" value={townState.publicPanic} color="bg-purple-500" />
      </div>
    </div>
  );
};

export default TownStateDisplay;