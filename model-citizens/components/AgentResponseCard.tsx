
import React, { useState } from 'react';
import { AgentRole, DiscussionLogEntry } from '../types';
import { AGENT_PROFILES, ICONS } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface AgentResponseCardProps {
  agentRole: AgentRole;
  entry: DiscussionLogEntry | undefined;
  isThinking: boolean;
  round: number;
  currentSpeaker: AgentRole | null;
}

const ResponseSection: React.FC<{ title: string; content: string; icon: React.ReactNode; isStatement?: boolean }> = ({ title, content, icon, isStatement = false }) => (
    <div className="animate-fade-in">
        <div className="flex items-center mb-1">
            <span className={`w-5 h-5 ${isStatement ? "text-teal-400" : "text-cyan-400"}`}>{icon}</span>
            <h3 className={`ml-2 text-md font-semibold ${isStatement ? "text-teal-400" : "text-cyan-400"}`}>{title}</h3>
        </div>
        <div className={`p-2 rounded-md border text-sm ${isStatement ? "bg-slate-900/70 border-slate-600" : "bg-slate-800 border-slate-700"}`}>
          <p className="text-slate-300 whitespace-pre-wrap">{content || "..."}</p>
        </div>
    </div>
);


const AgentResponseCard: React.FC<AgentResponseCardProps> = ({ agentRole, entry, isThinking, round, currentSpeaker }) => {
  const agentProfile = AGENT_PROFILES[agentRole];
  const [isThoughtRevealed, setIsThoughtRevealed] = useState(false);

  const renderContent = () => {
    if (isThinking) {
      return (
         <div className="flex flex-col justify-center items-center h-full text-cyan-400">
            <div className="w-8 h-8"><LoadingSpinner/></div>
            <p className="mt-2 text-md font-semibold">Thinking...</p>
         </div>
      );
    }
    
    if (entry?.response) {
      return (
        <div className="space-y-3">
            {isThoughtRevealed ? (
                <ResponseSection title="Internal Thought" content={entry.response.internalThought} icon={ICONS.THOUGHT_BUBBLE} />
            ) : (
                 <div className="text-center animate-fade-in">
                    <button 
                        onClick={() => setIsThoughtRevealed(true)}
                        className="inline-flex items-center px-3 py-1.5 border border-slate-600 text-xs font-medium rounded-md shadow-sm text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-colors"
                    >
                        {ICONS.EYE_ICON}
                        Reveal Thought
                    </button>
                </div>
            )}
            <ResponseSection title="Statement" content={entry.response.statement} icon={ICONS.GAVEL} isStatement={true}/>
        </div>
      );
    }
    
    // Agent has not spoken yet in this round
    return (
      <div className="text-center text-slate-500 h-full flex flex-col justify-center items-center p-2">
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-slate-600 mb-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>

        <p className="text-md font-semibold">Listening...</p>
        {currentSpeaker && <p className="text-xs mt-1 text-slate-400">Now speaking: {currentSpeaker.split(' ').pop()}</p>}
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

export default AgentResponseCard;
