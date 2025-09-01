

import { useReducer, useCallback, useEffect } from 'react';
import { TownState, AgentResponse, AgentRole, CrisisEvent, DiscussionLogEntry, RoundOutcome, GameState, FinalDecision, FinalDecisionLogEntry, FinalOutcome } from '../types';
import { getAgentStatement, getRoundOutcome, getAgentFinalDecision, calculateFinalOutcome } from '../services/aiService';
import { INITIAL_TOWN_STATE, CRISIS_SCENARIOS, MAX_ROUNDS, AGENT_PROFILES } from '../constants';

interface SimulationState {
    gameState: GameState;
    townState: TownState;
    initialTownState: TownState; 
    discussionLog: DiscussionLogEntry[];
    finalDecisions: FinalDecisionLogEntry[];
    finalOutcome: FinalOutcome | null;
    currentRound: number;
    roundOutcome: RoundOutcome | null;
    isLoading: boolean;
    thinkingAgent: AgentRole | null;
    error: string | null;
    activeEvent: CrisisEvent | null;
    humanPlayerRole: AgentRole | null;
    speakerOrder: AgentRole[];
    currentSpeakerIndex: number;
    nextStateAfterSummary: GameState.Simulation | GameState.FinalDecision;
}

const initialState: SimulationState = {
    gameState: GameState.HomeScreen,
    townState: INITIAL_TOWN_STATE,
    initialTownState: INITIAL_TOWN_STATE,
    discussionLog: [],
    finalDecisions: [],
    finalOutcome: null,
    currentRound: 0,
    roundOutcome: null,
    isLoading: false,
    thinkingAgent: null,
    error: null,
    activeEvent: null,
    humanPlayerRole: null,
    speakerOrder: Object.values(AgentRole),
    currentSpeakerIndex: 0,
    nextStateAfterSummary: GameState.Simulation,
};

type SimulationAction = 
    | { type: 'SET_GAME_STATE'; payload: GameState }
    | { type: 'SELECT_ROLE'; payload: { role: AgentRole | null, speakerOrder: AgentRole[] } }
    | { type: 'SELECT_EVENT'; payload: CrisisEvent }
    | { type: 'START_SIMULATION' }
    | { type: 'START_TURN' }
    | { type: 'TURN_SUCCESS'; payload: { newLogEntry?: DiscussionLogEntry, newFinalDecision?: FinalDecisionLogEntry } }
    | { type: 'TURN_FAILURE'; payload: { error: string } }
    | { type: 'SUBMIT_HUMAN_INPUT'; payload: { newLogEntry?: DiscussionLogEntry, newFinalDecision?: FinalDecisionLogEntry } }
    | { type: 'START_SUMMARY_GENERATION'; payload: GameState.Simulation | GameState.FinalDecision }
    | { type: 'SET_ROUND_OUTCOME'; payload: RoundOutcome }
    | { type: 'PROCEED_FROM_SUMMARY' }
    | { type: 'START_CONSEQUENCE_CALCULATION' }
    | { type: 'SET_FINAL_OUTCOME'; payload: FinalOutcome }
    | { type: 'SET_ERROR'; payload: string }
    | { type: 'RETURN_TO_HOME' };

function simulationReducer(state: SimulationState, action: SimulationAction): SimulationState {
    switch (action.type) {
        case 'SET_GAME_STATE':
            return { ...state, gameState: action.payload };
        case 'SELECT_ROLE':
            return { ...state, humanPlayerRole: action.payload.role, speakerOrder: action.payload.speakerOrder, gameState: GameState.EventSelection };
        case 'SELECT_EVENT':
            return { ...state, activeEvent: action.payload, gameState: GameState.Transition };
        case 'START_SIMULATION':
            if (!state.activeEvent) return state;
            const crisis = CRISIS_SCENARIOS[state.activeEvent];
            const newInitialState: TownState = { ...INITIAL_TOWN_STATE, ...crisis.initialStateChange };
            return {
                ...initialState,
                gameState: GameState.Simulation,
                townState: newInitialState,
                initialTownState: newInitialState,
                activeEvent: state.activeEvent,
                humanPlayerRole: state.humanPlayerRole,
                speakerOrder: state.speakerOrder,
                currentRound: 1,
            };
        case 'START_TURN':
            return { ...state, isLoading: true, thinkingAgent: state.speakerOrder[state.currentSpeakerIndex], error: null };
        case 'TURN_SUCCESS':
            return {
                ...state,
                isLoading: false,
                thinkingAgent: null,
                discussionLog: action.payload.newLogEntry ? [...state.discussionLog, action.payload.newLogEntry] : state.discussionLog,
                finalDecisions: action.payload.newFinalDecision ? [...state.finalDecisions, action.payload.newFinalDecision] : state.finalDecisions,
                currentSpeakerIndex: state.currentSpeakerIndex + 1,
            };
        case 'TURN_FAILURE':
            return { ...state, isLoading: false, thinkingAgent: null, error: action.payload.error };
        case 'SUBMIT_HUMAN_INPUT':
            return {
                ...state,
                discussionLog: action.payload.newLogEntry ? [...state.discussionLog, action.payload.newLogEntry] : state.discussionLog,
                finalDecisions: action.payload.newFinalDecision ? [...state.finalDecisions, action.payload.newFinalDecision] : state.finalDecisions,
                currentSpeakerIndex: state.currentSpeakerIndex + 1,
            };
        case 'START_SUMMARY_GENERATION':
            return { ...state, isLoading: true, error: null, nextStateAfterSummary: action.payload };
        case 'SET_ROUND_OUTCOME':
             return { ...state, isLoading: false, roundOutcome: action.payload, gameState: GameState.RoundSummary };
        case 'PROCEED_FROM_SUMMARY':
            return { 
                ...state,
                gameState: state.nextStateAfterSummary, 
                currentSpeakerIndex: 0,
                currentRound: state.nextStateAfterSummary === GameState.Simulation ? state.currentRound + 1 : state.currentRound
            };
        case 'START_CONSEQUENCE_CALCULATION':
            return { ...state, isLoading: true, error: null };
        case 'SET_FINAL_OUTCOME':
            return { ...state, finalOutcome: action.payload, townState: action.payload.finalTownState, gameState: GameState.EndScreen, isLoading: false };
        case 'SET_ERROR':
             return { ...state, error: action.payload, isLoading: false, gameState: GameState.Simulation }; // Go back to simulation on error
        case 'RETURN_TO_HOME':
            return initialState;
        default:
            return state;
    }
}

export const useSimulationEngine = () => {
    const [state, dispatch] = useReducer(simulationReducer, initialState);
    const {
        gameState, townState, initialTownState, discussionLog, finalDecisions, currentRound, activeEvent,
        humanPlayerRole, speakerOrder, currentSpeakerIndex, isLoading, error
    } = state;

    const currentSpeaker = speakerOrder[currentSpeakerIndex] ?? null;

    const advanceSimulation = useCallback(async () => {
        if (!activeEvent || !currentSpeaker) return;

        dispatch({ type: 'START_TURN' });
        // Further increased delay to avoid API rate-limiting errors (429).
        await new Promise(resolve => setTimeout(resolve, 2500));

        try {
            if (gameState === GameState.Simulation) {
                const transcript = discussionLog.map(entry => ({
                    round: entry.round,
                    role: entry.role,
                    statement: entry.response.statement
                }));

                const response = await getAgentStatement(currentSpeaker, townState, activeEvent, transcript, currentRound);
                dispatch({ type: 'TURN_SUCCESS', payload: { newLogEntry: { round: currentRound, role: currentSpeaker, response } } });
            } else if (gameState === GameState.FinalDecision) {
                 const fullTranscript = discussionLog.map(log => ({ round: log.round, role: log.role, statement: log.response.statement }));
                const decision = await getAgentFinalDecision(currentSpeaker, activeEvent, fullTranscript);
                dispatch({ type: 'TURN_SUCCESS', payload: { newFinalDecision: { role: currentSpeaker, decision } } });
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : 'An unknown error occurred.';
            dispatch({ type: 'TURN_FAILURE', payload: { error: message } });
        }
    }, [activeEvent, currentSpeaker, gameState, discussionLog, currentRound, townState]);

    useEffect(() => {
        const isAITurn = currentSpeaker && humanPlayerRole !== currentSpeaker;
        const isSimulationRunning = gameState === GameState.Simulation || gameState === GameState.FinalDecision;

        if (isAITurn && isSimulationRunning && !isLoading && !error) {
            advanceSimulation();
        }
    }, [currentSpeaker, humanPlayerRole, gameState, isLoading, error, advanceSimulation]);


    const generateSummaryAndProceed = async (nextState: GameState.Simulation | GameState.FinalDecision) => {
        if (!activeEvent) return;
        dispatch({ type: 'START_SUMMARY_GENERATION', payload: nextState });
        try {
            const transcript = discussionLog.filter(e => e.round === currentRound).map(e => ({ role: e.role, statement: e.response.statement }));
            if (transcript.length === 0) {
                 dispatch({ type: 'SET_ROUND_OUTCOME', payload: { summary: "No discussion took place this round. The council moves forward." } });
                 return;
            }
            const outcome = await getRoundOutcome(activeEvent, townState, currentRound, transcript);
            dispatch({ type: 'SET_ROUND_OUTCOME', payload: outcome });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'An unknown error occurred during summary generation.';
            dispatch({ type: 'SET_ERROR', payload: message });
        }
    };


    const actions = {
        changeGameState: (newGameState: GameState) => dispatch({ type: 'SET_GAME_STATE', payload: newGameState }),
        selectRole: (role: AgentRole | null) => {
            const shuffled = [...Object.values(AgentRole)].sort(() => Math.random() - 0.5);
            dispatch({ type: 'SELECT_ROLE', payload: { role, speakerOrder: shuffled } });
        },
        selectEvent: (event: CrisisEvent) => dispatch({ type: 'SELECT_EVENT', payload: event }),
        startSimulation: () => dispatch({ type: 'START_SIMULATION' }),
        submitHumanStatement: (statement: string) => {
            if (!humanPlayerRole) return;
            const response: AgentResponse = { internalThought: "(This is my decision as the player.)", statement };
            dispatch({ type: 'SUBMIT_HUMAN_INPUT', payload: { newLogEntry: { round: currentRound, role: humanPlayerRole, response } } });
        },
        submitHumanFinalDecision: (decision: FinalDecision) => {
            if (!humanPlayerRole) return;
            dispatch({ type: 'SUBMIT_HUMAN_INPUT', payload: { newFinalDecision: { role: humanPlayerRole, decision } } });
        },
        startNextRound: () => generateSummaryAndProceed(GameState.Simulation),
        startFinalDecisionPhase: () => generateSummaryAndProceed(GameState.FinalDecision),
        proceedFromSummary: () => dispatch({ type: 'PROCEED_FROM_SUMMARY' }),
        calculateConsequences: async () => {
            if (!activeEvent) return;
            dispatch({ type: 'START_CONSEQUENCE_CALCULATION' });
            try {
                const outcome = await calculateFinalOutcome(activeEvent, initialTownState, finalDecisions);
                dispatch({ type: 'SET_FINAL_OUTCOME', payload: outcome });
            } catch (err) {
                const message = err instanceof Error ? err.message : 'An unknown error occurred calculating the final outcome.';
                dispatch({ type: 'SET_ERROR', payload: message });
            }
        },
        returnToHome: () => dispatch({ type: 'RETURN_TO_HOME' }),
    };

    return { state: { ...state, currentSpeaker, currentSpeakerIndex }, actions };
};