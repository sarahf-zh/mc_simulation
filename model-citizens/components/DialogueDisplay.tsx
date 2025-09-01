
import React, { useState, useMemo } from 'react';
import { AgentRole, DiscussionLogEntry, FinalDecisionLogEntry } from '../types';
import { ICONS, AGENT_PROFILES } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface DialogueDisplayProps {
    isLoading: boolean;
    thinkingAgent: AgentRole | null;
    error: string | null;
    currentSpeaker: AgentRole | null;
    discussionLog: DiscussionLogEntry[];
    finalDecisions: FinalDecisionLogEntry[];
    isFinalDecision: boolean;
    children: React.ReactNode; // For user input cards
    humanPlayerRole: AgentRole | null;
}

const LastMessage: React.FC<{ message: DiscussionLogEntry | FinalDecisionLogEntry }> = ({ message }) => {
    const [isThoughtRevealed, setIsThoughtRevealed] = useState(false);
    const profile = AGENT_PROFILES[message.role];
    const decision = (message as FinalDecisionLogEntry).decision;
    const response = (message as DiscussionLogEntry).response;

    return (
        <div className="w-full animate-fade-in max-h-[85px] overflow-y-auto pr-2">
            <div className="text-lg">
                <span className="font-bold text-cyan-400">{profile.name}:</span>
                <span className="ml-2 text-white">{decision ? decision.finalPlan : response.statement}</span>
            </div>
            {response && (
                <div className="text-sm mt-1">
                    <button
                        onClick={() => setIsThoughtRevealed(!isThoughtRevealed)}
                        className="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded-md text-slate-300 bg-slate-700/50 hover:bg-slate-600/50"
                    >
                        {ICONS.EYE_ICON}
                        {isThoughtRevealed ? 'Hide Thought' : 'Reveal Thought'}
                    </button>
                    {isThoughtRevealed && <span className="ml-2 text-slate-400 italic">"{response.internalThought}"</span>}
                </div>
            )}
        </div>
    );
};

// This sub-component determines what to show in the right-hand action panel.
const ActionPanel: React.FC<Omit<DialogueDisplayProps, 'discussionLog' | 'finalDecisions' | 'isFinalDecision'>> = (props) => {
    const { 
        isLoading, thinkingAgent, error, children
    } = props;

    // 1. Show loading spinner if an agent is thinking.
    if (isLoading && thinkingAgent) {
        return (
            <div className="flex items-center justify-center h-full text-cyan-300">
                <div className="w-8 h-8 mr-4"><LoadingSpinner /></div>
                <p className="font-bold text-lg animate-pulse">{thinkingAgent} is thinking...</p>
            </div>
        );
    }

    // 2. Show an error message if something went wrong.
    if (error) {
        return <p className="text-red-400 font-bold text-lg text-center">{error}</p>;
    }
    
    // 3. Show the user input card if it's the player's turn.
    if (children) {
        return <>{children}</>;
    }
    
    // Fallback, should not be reached often but provides a neutral state.
    return null;
}


const DialogueDisplay: React.FC<DialogueDisplayProps> = (props) => {
    const { discussionLog, finalDecisions, isFinalDecision } = props;

    const lastMessage = useMemo(() => {
        if (isFinalDecision) {
            return finalDecisions.length > 0 ? finalDecisions[finalDecisions.length - 1] : null;
        }
        return discussionLog.length > 0 ? discussionLog[discussionLog.length - 1] : null;
    }, [discussionLog, finalDecisions, isFinalDecision]);
    
    return (
        <div className="absolute bottom-0 left-0 w-full h-[100px] bg-black/50 backdrop-blur-md border-t-2 border-slate-700 flex items-center justify-center z-20">
            <div className="w-full grid grid-cols-2 divide-x divide-slate-600/70 px-4">
                <div className="pr-4 flex items-center h-full">
                    {lastMessage ? (
                       <LastMessage message={lastMessage} />
                    ) : (
                        <p className="text-slate-400 text-lg animate-pulse">The discussion is about to begin...</p>
                    )}
                </div>
                <div className="pl-4">
                    <ActionPanel {...props} />
                </div>
            </div>
        </div>
    );
};

export default DialogueDisplay;
