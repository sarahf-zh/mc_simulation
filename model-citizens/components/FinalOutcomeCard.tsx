import React from 'react';
import type { FinalOutcome } from '../types';
import { ICONS } from '../constants';

interface FinalOutcomeCardProps {
    outcome: FinalOutcome;
}

const FinalOutcomeCard: React.FC<FinalOutcomeCardProps> = ({ outcome }) => {
    return (
        <div className="bg-slate-800/60 p-6 rounded-lg shadow-lg border-2 border-red-500/50 animate-fade-in">
            <div className="flex items-center mb-3">
                {ICONS.CONSEQUENCES}
                <h2 className="ml-3 text-2xl font-bold text-white">Final Consequences</h2>
            </div>
            <div className="border-t border-slate-700 pt-3">
                <p className="text-slate-200 text-lg leading-relaxed">{outcome.summary}</p>
            </div>
        </div>
    );
}

export default FinalOutcomeCard;
