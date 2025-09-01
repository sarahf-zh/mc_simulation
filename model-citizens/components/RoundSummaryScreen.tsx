import React from 'react';
import { GameState, RoundOutcome } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface RoundSummaryScreenProps {
    isLoading: boolean;
    outcome: RoundOutcome | null;
    currentRound: number;
    nextState: GameState.Simulation | GameState.FinalDecision;
    onProceed: () => void;
}

const RoundSummaryScreen: React.FC<RoundSummaryScreenProps> = ({ isLoading, outcome, currentRound, nextState, onProceed }) => {

    const buttonText = nextState === GameState.FinalDecision
        ? "Proceed to Final Decisions"
        : `Begin Round ${currentRound + 1}`;

    return (
        <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-lg flex flex-col items-center justify-center z-50 animate-fade-in p-4">
            <div className="w-full max-w-2xl text-center bg-slate-800/50 border-2 border-cyan-500/30 rounded-2xl shadow-2xl p-8">
                 {isLoading && (
                    <div className="space-y-6">
                        <h2 className="font-pixel text-3xl text-cyan-400">Generating Summary...</h2>
                        <div className="flex justify-center">
                            <LoadingSpinner />
                        </div>
                    </div>
                )}
                
                {outcome && !isLoading && (
                     <div className="animate-fade-in space-y-6">
                        <h2 className="font-pixel text-4xl text-white">
                            End of Round {currentRound}
                        </h2>
                        <div className="border-t border-slate-600 my-4"></div>
                        <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
                            {outcome.summary}
                        </p>
                         <div className="border-t border-slate-600 my-4"></div>
                        <button 
                            onClick={onProceed}
                            className="font-pixel bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all hover:scale-105 active:scale-100 shadow-lg"
                        >
                            {buttonText}
                        </button>
                     </div>
                )}
            </div>
        </div>
    );
};

export default RoundSummaryScreen;
