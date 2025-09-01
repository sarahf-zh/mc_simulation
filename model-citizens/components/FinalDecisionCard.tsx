
import React from 'react';
import { AgentRole, FinalDecisionLogEntry } from '../types';
import { AGENT_PROFILES, ICONS } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface FinalDecisionCardProps {
  agentRole: AgentRole;
  entry: FinalDecisionLogEntry | undefined;
  isThinking: boolean;
}

const InfoSection: React.FC<{ title: string; content: string; icon: React.ReactNode; isPlan?: boolean }> = ({ title, content, icon, isPlan = false }) => (
    <div className="animate-fade-in">
        <div className="flex items-center mb-1">
            <span className={`w-5 h-5 ${isPlan ? "text-red-400" : "text-cyan-400"}`}>{icon}</span>
            <h3 className={`ml-2 text-md font-semibold ${isPlan ? "text-red-400" : "text-cyan-400"}`}>{title}</h3>
        </div>
        <div className={`p-2 rounded-md border text-sm ${isPlan ? "bg-slate-900/70 border-slate-600" : "bg-slate-800 border-slate-700"}`}>
          <p className="text-slate-300 whitespace-pre-wrap">{content || "..."}</p>
        </div>
    </div>
);


const FinalDecisionCard: React.FC<FinalDecisionCardProps> = ({ agentRole, entry, isThinking }) => {
  const agentProfile = AGENT_PROFILES[agentRole];

  const renderContent = () => {
    if (isThinking) {
      return (
         <div className="flex flex-col justify-center items-center h-full text-cyan-400">
            <div className="w-8 h-8"><LoadingSpinner/></div>
            <p className="mt-2 text-md font-semibold">Deciding...</p>
         </div>
      );
    }
    
    if (entry?.decision) {
      return (
        <div className="space-y-3">
            <InfoSection title="Reasoning" content={entry.decision.reasoning} icon={ICONS.REASONING} />
            <InfoSection title="Final Plan" content={entry.decision.finalPlan} icon={ICONS.FINAL_PLAN} isPlan={true}/>
        </div>
      );
    }

    return (
      <div className="text-center text-slate-500 h-full flex flex-col justify-center items-center">
        <p className="text-md font-semibold">Awaiting Decision...</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-800/70 p-3 rounded-lg shadow-lg border border-slate-700 flex flex-col backdrop-blur-sm w-full min-h-[220px] max-h-[280px]">
      <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
        <div className="flex items-center">
            <span className="text-cyan-400">{agentProfile.icon}</span>
            <div className="ml-2">
                <h2 className="text-md font-bold text-white">{agentProfile.name}</h2>
            </div>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default FinalDecisionCard;
