import { AgentRole } from '../types';
import type { AgentResponse, TownState, CrisisEvent, RoundOutcome, FinalDecision, FinalDecisionLogEntry, FinalOutcome } from '../types';
import { getGeminiResponse, getRoundSummary as getGeminiRoundSummary, getFinalDecision as getGeminiFinalDecision, getFinalOutcome as getGeminiFinalOutcome } from './geminiService';
import { getGptStatement, getGptFinalDecision } from './chatGptService';

/**
 * Dispatches the request to the appropriate AI service based on the agent's role.
 * This allows for using different models (like Gemini or a mocked ChatGPT) for different agents.
 */
export const getAgentStatement = async (
  role: AgentRole,
  townState: TownState,
  event: CrisisEvent,
  transcript: { round: number, role: AgentRole, statement: string }[],
  currentRound: number
): Promise<AgentResponse> => {
  if (role === AgentRole.MayorCrane) {
    // Route to the service intended for the opposing mayor
    return getGptStatement(role, townState, event, transcript, currentRound);
  }
  
  // Default to the Gemini service for all other agents
  return getGeminiResponse(role, townState, event, transcript, currentRound);
};

/**
 * Dispatches the request to the appropriate AI service to get a round summary.
 */
export const getRoundOutcome = async (
    event: CrisisEvent,
    townState: TownState,
    round: number,
    transcript: { role: AgentRole, statement: string }[]
): Promise<RoundOutcome> => {
    // Currently, only one summarization service exists, but this structure allows for future options.
    return getGeminiRoundSummary(event, townState, round, transcript);
}

/**
 * Dispatches the request to get a final decision from the appropriate AI service.
 */
export const getAgentFinalDecision = async (
  role: AgentRole,
  event: CrisisEvent,
  fullTranscript: { round: number, role: AgentRole, statement: string }[]
): Promise<FinalDecision> => {
  if (role === AgentRole.MayorCrane) {
    return getGptFinalDecision(role, event, fullTranscript);
  }
  return getGeminiFinalDecision(role, event, fullTranscript);
};

/**
 * Calls the AI service to calculate the final outcome of the simulation.
 */
export const calculateFinalOutcome = async (
  event: CrisisEvent,
  initialState: TownState,
  finalDecisions: FinalDecisionLogEntry[],
): Promise<FinalOutcome> => {
  return getGeminiFinalOutcome(event, initialState, finalDecisions);
}