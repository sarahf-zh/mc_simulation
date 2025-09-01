


import { AgentRole } from '../types';
import type { AgentResponse, TownState, CrisisEvent, FinalDecision } from '../types';

/**
 * MOCK a statement from a ChatGPT-powered agent.
 * This is a placeholder that simulates Mayor Crane's combative personality.
 */
export const getGptStatement = async (
  role: AgentRole,
  _townState: TownState,
  _event: CrisisEvent,
  transcript: { round: number, role: AgentRole, statement: string }[],
  currentRound: number,
): Promise<AgentResponse> => {
  console.log(`Routing ${role} to mock ChatGPT service for round ${currentRound}.`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const lastStatementFromBrooks = [...transcript].reverse().find(d => d.role === AgentRole.MayorBrooks)?.statement;

  let internalThought = "This crisis is a golden opportunity to expose the incompetence across the river. I need to look decisive.";
  let statement = "While others talk, Westbridge acts. We are mobilizing our resources to protect our border, with or without regional cooperation.";

  if (lastStatementFromBrooks) {
    internalThought = `Brooks just said "${lastStatementFromBrooks}". Predictably bureaucratic. This is the perfect foil for my decisive stance.`;
    statement = `In direct contrast to Mayor Brooks' suggestion to 'form a committee', I am immediately deploying resources. Action, not administration, is what's needed.`;
  } else if (currentRound > 1) {
    internalThought = `The discussion is going in circles. Time to be disruptive and take control of the narrative.`;
    statement = `Are we still debating this? My city has already implemented a plan. Perhaps you should be taking notes.`;
  }

  // Return a hardcoded, stylistically appropriate response for Mayor Crane
  return { internalThought, statement };
};


/**
 * MOCK a final decision from a ChatGPT-powered agent.
 */
export const getGptFinalDecision = async (
  role: AgentRole,
  _event: CrisisEvent,
  transcript: { round: number, role: AgentRole, statement: string }[],
): Promise<FinalDecision> => {
  console.log(`Routing ${role} to mock ChatGPT service for final decision.`);
  await new Promise(resolve => setTimeout(resolve, 600));

  const brooksWasPresent = transcript.some(d => d.role === AgentRole.MayorBrooks);

  if (brooksWasPresent) {
      return {
          reasoning: "Brooks's council is clearly incapable of decisive action. My constituents elected me to lead, not to dither. I will act independently to protect my city and, in doing so, demonstrate what real leadership looks like.",
          finalPlan: "I am formally requesting state intervention to manage this crisis regionally, bypassing Mayor Brooks's authority entirely. My office will coordinate directly with the governor.",
      };
  }

  return {
      reasoning: "The discussion was chaotic and unproductive. My city needs a leader who acts, not talks. This is my chance.",
      finalPlan: "I will deploy my city's emergency resources to secure our shared border, then hold a press conference to announce our independent and superior crisis response.",
  };
};