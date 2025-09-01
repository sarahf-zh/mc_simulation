

import React, { useState } from 'react';
import { AgentRole, FinalDecision } from '../types';
import { AGENT_PROFILES, ICONS } from '../constants';

interface UserFinalDecisionCardProps {
  agentRole: AgentRole;
  onSubmit: (decision: FinalDecision) => void;
}

const UserFinalDecisionCard: React.FC<UserFinalDecisionCardProps> = ({ agentRole, onSubmit }) => {
  const [reasoning, setReasoning] = useState('');
  const [finalPlan, setFinalPlan] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reasoning.trim() && finalPlan.trim()) {
      onSubmit({ reasoning, finalPlan });
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2 animate-fade-in p-2">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 flex items-center w-40">
          <span className="text-cyan-400 w-5 h-5">{ICONS.REASONING}</span>
          <label htmlFor="user-reasoning" className="ml-2 font-bold text-white">Reasoning:</label>
        </div>
        <input
            id="user-reasoning"
            value={reasoning}
            onChange={(e) => setReasoning(e.target.value)}
            placeholder="(Private thought) Why are you making this decision?"
            className="flex-grow p-2 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none text-white placeholder-slate-400"
            required
            autoFocus
        />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 flex items-center w-40">
           <span className="text-red-400 w-5 h-5">{ICONS.FINAL_PLAN}</span>
           <label htmlFor="user-plan" className="ml-2 font-bold text-white">Final Plan:</label>
        </div>
        <input
            id="user-plan"
            value={finalPlan}
            onChange={(e) => setFinalPlan(e.target.value)}
            placeholder="(Public statement) What is your final action?"
            className="flex-grow p-2 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-red-500 focus:outline-none text-white placeholder-slate-400"
            required
        />
        <button
            type="submit"
            className="flex-shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
            Submit Decision
        </button>
      </div>
    </form>
  );
};

export default UserFinalDecisionCard;
