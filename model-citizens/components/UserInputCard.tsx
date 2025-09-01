

import React, { useState } from 'react';
import { AgentRole } from '../types';
import { AGENT_PROFILES, ICONS } from '../constants';

interface UserInputCardProps {
  agentRole: AgentRole;
  onSubmit: (statement: string) => void;
}

const UserInputCard: React.FC<UserInputCardProps> = ({ agentRole, onSubmit }) => {
  const [statement, setStatement] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (statement.trim()) {
      onSubmit(statement.trim());
      setStatement('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="w-full flex items-center gap-4 animate-fade-in p-2">
      <div className="flex-shrink-0 flex items-center">
         <span className="text-cyan-400 w-6 h-6">{ICONS.USER_INPUT}</span>
         <label htmlFor="user-statement" className="ml-2 font-bold text-lg text-white">Your Statement:</label>
      </div>
      <input
          id="user-statement"
          value={statement}
          onChange={(e) => setStatement(e.target.value)}
          placeholder="What do you say to the council?"
          className="flex-grow p-2 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none text-white placeholder-slate-400"
          aria-label="Your statement"
          required
          autoFocus
      />
      <button
          type="submit"
          className="flex-shrink-0 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
      >
          Submit
      </button>
    </form>
  );
};

export default UserInputCard;
