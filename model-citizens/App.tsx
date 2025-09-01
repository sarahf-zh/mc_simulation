
import React from 'react';
import { useSimulationEngine } from './hooks/useSimulationEngine';
import { GameState, CrisisEvent, AgentRole, TownState } from './types';
import { CRISIS_SCENARIOS, AGENT_PROFILES, MAX_ROUNDS, AGENT_LAYOUT } from './constants';
import TownStateDisplay from './components/TownStateDisplay';
import RoundSummaryScreen from './components/RoundSummaryScreen';
import FinalOutcomeCard from './components/FinalOutcomeCard';
import { PixelHouse, PixelTree } from './components/PixelArt';
import CrisisAnimation from './components/CrisisAnimation';
import Boardroom from './components/Boardroom';
import DialogueDisplay from './components/DialogueDisplay';
import UserInputCard from './components/UserInputCard';
import UserFinalDecisionCard from './components/UserFinalDecisionCard';
import type { PixelCharacterProps } from './components/PixelCharacters';

const ScreenWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="max-w-7xl mx-auto space-y-6">
        <header className="text-center border-b border-slate-700 pb-4">
            <h1 className="font-pixel text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tighter">
                MODEL CITIZENS
            </h1>
            <p className="text-slate-400 mt-4 text-md md:text-lg">
                An Interactive AI Governance Simulation
            </p>
        </header>
        <div className="p-4 bg-slate-800/50 rounded-lg">{children}</div>
    </div>
);

const SimulationHeader: React.FC<{
    townState: TownState;
    currentRound: number;
    actions: {
        startNextRound: () => void;
        startFinalDecisionPhase: () => void;
    };
}> = ({ townState, currentRound, actions }) => (
     <div className="bg-slate-900/80 backdrop-blur-sm p-4 rounded-xl border border-slate-700 grid md:grid-cols-2 gap-6">
        <TownStateDisplay townState={townState} />
        <div className="bg-slate-800/50 p-6 rounded-lg flex flex-col justify-center items-center">
            <h2 className="text-xl font-bold">Discussion Round {currentRound}</h2>
            <div className="mt-4 text-center">
                <p className="text-slate-300 mb-4">The discussion is ongoing.</p>
                <div className="flex justify-center items-center space-x-4">
                    {currentRound < MAX_ROUNDS && (
                        <button
                            onClick={actions.startNextRound}
                            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg"
                        >
                            End Round {currentRound} & Summarize
                        </button>
                    )}
                    <button
                        onClick={actions.startFinalDecisionPhase}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg"
                    >
                        Proceed to Final Decisions
                    </button>
                </div>
            </div>
        </div>
    </div>
);


function App() {
    const { state, actions } = useSimulationEngine();
    const { 
        gameState, townState, discussionLog, currentRound, roundOutcome, 
        finalDecisions, finalOutcome, isLoading, error, activeEvent, 
        thinkingAgent, humanPlayerRole, currentSpeaker, currentSpeakerIndex,
        nextStateAfterSummary
    } = state;

    const renderContent = () => {
        switch (gameState) {
            case GameState.HomeScreen:
                return (
                    <div className="relative w-full h-screen overflow-hidden bg-sky-400 flex flex-col justify-between">
                        {/* Sky and Title */}
                        <div className="relative z-10 w-full pt-16 md:pt-24 text-center">
                            <h1 className="font-pixel text-5xl md:text-8xl text-white" style={{ textShadow: '4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000' }}>
                                MODEL
                            </h1>
                            <h1 className="font-pixel text-5xl md:text-8xl text-white mt-2" style={{ textShadow: '4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000' }}>
                                CITIZENS
                            </h1>
                        </div>

                        {/* Landscape */}
                        <div className="relative z-0 w-full h-1/2">
                            <div className="absolute bottom-0 left-0 w-full h-full bg-green-500"></div>
                            <div className="absolute bottom-0 left-0 w-full h-24 bg-amber-700"></div>

                             <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-end">
                                <PixelTree />
                                <PixelHouse wallColor="bg-yellow-300" roofColor="bg-red-700" />
                                <PixelTree />
                                <PixelHouse wallColor="bg-orange-300" roofColor="bg-orange-600" />
                                <PixelTree />
                                <PixelHouse wallColor="bg-yellow-300" roofColor="bg-blue-700" />
                                <PixelTree />
                            </div>
                        </div>

                        {/* Play Button */}
                        <div className="relative z-10 w-full flex flex-col justify-end items-center text-center pb-12">
                            <button 
                                onClick={() => actions.changeGameState(GameState.RoleSelection)} 
                                className="font-pixel bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 border-b-4 border-yellow-700 hover:border-yellow-600 text-2xl transition-all hover:translate-y-px active:translate-y-1 active:border-b-0 rounded-md shadow-lg"
                            >
                                PLAY
                            </button>
                        </div>
                    </div>
                );
            
            case GameState.RoleSelection:
                return (
                    <ScreenWrapper>
                        <div className="text-center">
                            <h2 className="text-2xl font-bold mb-4">Choose Your Role</h2>
                            <p className="mb-6 text-slate-300">Select a leader to play as, or choose to be an observer.</p>
                             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                {Object.entries(AGENT_PROFILES).map(([key, profile]) => {
                                    // Don't allow playing as the rival mayor
                                    if(key === AgentRole.MayorCrane) return null;

                                    return (
                                        <button 
                                            key={key} 
                                            onClick={() => actions.selectRole(key as AgentRole)}
                                            className="bg-slate-700 hover:bg-slate-600 p-4 rounded-lg text-left transition-all duration-200 hover:ring-2 ring-cyan-400"
                                        >
                                            <div className="flex items-center mb-2">
                                                <div className="w-12 h-12 flex items-center justify-center text-cyan-400 bg-slate-800 rounded-md">
                                                  {React.cloneElement(profile.icon as React.ReactElement<PixelCharacterProps>, { isSpeaking: false, isIcon: true })}
                                                </div>
                                                <h3 className="font-bold text-lg text-white ml-3">{profile.name}</h3>
                                            </div>
                                            <p className="text-sm text-slate-400">{profile.backstory}</p>
                                        </button>
                                    )
                                })}
                            </div>
                            <button onClick={() => actions.selectRole(null)} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg">
                                Enter as Observer
                            </button>
                        </div>
                    </ScreenWrapper>
                );

            case GameState.EventSelection:
                return (
                    <ScreenWrapper>
                        <div className="text-center">
                            <h2 className="text-2xl font-bold mb-4">Choose a Crisis Scenario</h2>
                             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Object.entries(CRISIS_SCENARIOS).map(([key, scenario]) => (
                                    <button 
                                        key={key} 
                                        onClick={() => actions.selectEvent(key as CrisisEvent)}
                                        className="bg-slate-700 hover:bg-slate-600 p-4 rounded-lg text-left"
                                    >
                                        <h3 className="font-bold text-lg text-cyan-400">{key}</h3>
                                        <p className="text-sm text-slate-300">{scenario.description}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </ScreenWrapper>
                );

            case GameState.Transition:
                return (
                    <div className="w-full h-screen overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full z-0">
                            <CrisisAnimation event={activeEvent} />
                        </div>
                        <div className="relative z-10 p-4 md:p-8 flex flex-col justify-between h-full">
                            <header className="text-center bg-black/60 p-4 rounded-lg backdrop-blur-sm">
                                <h2 className="font-pixel text-2xl md:text-3xl text-white">Crisis Incoming</h2>
                                <p className="text-xl text-red-400 font-bold mt-2">{activeEvent}</p>
                            </header>
                            <div className="text-center bg-black/60 p-6 rounded-lg backdrop-blur-sm">
                                <p className="mb-4 text-slate-200 text-lg">The council is gathering. Prepare for discussion.</p>
                                <button onClick={actions.startSimulation} className="font-pixel bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all hover:scale-105 active:scale-100">
                                    Begin Round 1
                                </button>
                            </div>
                        </div>
                    </div>
                );

            case GameState.Simulation:
            case GameState.FinalDecision:
                const isFinalDecision = gameState === GameState.FinalDecision;
                const allAgentsInFinalDecisionMade = finalDecisions.length === Object.keys(AGENT_PROFILES).length;
                const isUserTurn = humanPlayerRole !== null && currentSpeaker === humanPlayerRole;

                return (
                    <div className="w-full h-screen overflow-hidden flex flex-col">
                        <header className="p-4 grid md:grid-cols-2 gap-4 bg-slate-900/50 backdrop-blur-sm z-20">
                             <TownStateDisplay townState={townState} />
                             <div className="bg-slate-800/50 p-4 rounded-lg flex flex-col justify-center items-center">
                                 <h2 className="text-lg font-bold">{isFinalDecision ? 'Final Decision Phase' : `Discussion Round ${currentRound}`}</h2>
                                 <div className="flex space-x-2 mt-2">
                                    {!isFinalDecision && currentRound < MAX_ROUNDS && (
                                        <button onClick={actions.startNextRound} className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-3 rounded-md text-sm">
                                            End Round & Summarize
                                        </button>
                                    )}
                                    <button onClick={actions.startFinalDecisionPhase} disabled={isFinalDecision} className="bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white font-bold py-2 px-3 rounded-md text-sm">
                                        Go to Final Decisions
                                    </button>
                                 </div>
                             </div>
                        </header>

                        <div className="flex-grow relative">
                             <Boardroom>
                                {Object.values(AgentRole).map(role => {
                                    const layout = AGENT_LAYOUT[role];
                                    const profile = AGENT_PROFILES[role];
                                    
                                    return (
                                        <div key={role} className={`absolute ${layout.position} z-10`}>
                                            {React.cloneElement(profile.icon as React.ReactElement<PixelCharacterProps>, { isSpeaking: currentSpeaker === role })}
                                        </div>
                                    )
                                })}
                            </Boardroom>

                            <DialogueDisplay
                                isLoading={isLoading}
                                thinkingAgent={thinkingAgent}
                                error={error}
                                currentSpeaker={currentSpeaker}
                                discussionLog={discussionLog}
                                finalDecisions={finalDecisions}
                                isFinalDecision={isFinalDecision}
                                humanPlayerRole={humanPlayerRole}
                            >
                               {isUserTurn && !isFinalDecision && (
                                   <UserInputCard agentRole={humanPlayerRole!} onSubmit={actions.submitHumanStatement} />
                               )}
                               {isUserTurn && isFinalDecision && (
                                   <UserFinalDecisionCard agentRole={humanPlayerRole!} onSubmit={actions.submitHumanFinalDecision} />
                               )}
                            </DialogueDisplay>
                            
                            {isFinalDecision && (
                                <div className="absolute bottom-[120px] left-1/2 -translate-x-1/2 z-30">
                                    <button
                                         onClick={actions.calculateConsequences}
                                         disabled={isLoading || !allAgentsInFinalDecisionMade}
                                         className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg font-pixel"
                                     >
                                         {isLoading ? 'CALCULATING...' : 'SEE THE CONSEQUENCES'}
                                     </button>
                                </div>
                            )}
                        </div>
                    </div>
                );
            
            case GameState.RoundSummary:
                return (
                    <RoundSummaryScreen
                        isLoading={isLoading}
                        outcome={roundOutcome}
                        currentRound={currentRound}
                        nextState={nextStateAfterSummary}
                        onProceed={actions.proceedFromSummary}
                    />
                );

            case GameState.EndScreen:
                 return (
                    <ScreenWrapper>
                        <div className="text-center space-y-6">
                             <h2 className="text-3xl font-bold">Simulation Concluded: {activeEvent}</h2>
                             <p className="text-lg text-slate-300">The final outcome after the discussion and decisive actions.</p>
                             <div className="max-w-xl mx-auto space-y-8">
                                {finalOutcome && <FinalOutcomeCard outcome={finalOutcome} />}
                                <TownStateDisplay townState={townState} />
                             </div>
                             <div className="pt-4">
                                <button onClick={actions.returnToHome} className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-xl">
                                    Play Again
                                </button>
                             </div>
                        </div>
                    </ScreenWrapper>
                );

            default:
                return <ScreenWrapper>Unknown game state.</ScreenWrapper>;
        }
    };

    return (
        <main className={`${gameState === GameState.HomeScreen || gameState === GameState.Transition ? '' : 'p-0'} bg-slate-900 text-white min-h-screen font-sans antialiased`}>
            {renderContent()}
        </main>
    );
}

export default App;
