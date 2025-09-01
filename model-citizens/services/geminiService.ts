



import { GoogleGenAI, Type } from "@google/genai";
import { AgentRole, CrisisEvent } from '../types';
import type { AgentResponse, TownState, DiscussionLogEntry, RoundOutcome, FinalDecision, FinalDecisionLogEntry, FinalOutcome } from '../types';
import { AGENT_PROFILES, CRISIS_SCENARIOS } from '../constants';

// This check is to prevent crashing in environments where process.env is not defined.
const apiKey = typeof process !== 'undefined' && process.env && process.env.API_KEY
  ? process.env.API_KEY
  : "";

if (!apiKey) {
  console.warn("API_KEY environment variable not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey });

const MOODS = [
    'pragmatic', 'cautious', 'optimistic', 'frustrated', 'impatient', 'cooperative', 
    'skeptical', 'inspirational', 'worried', 'aggressive', 'calm', 'disappointed'
];

const getRandomMood = () => MOODS[Math.floor(Math.random() * MOODS.length)];

const getCriticalFocus = (townState: TownState): string => {
    const stats: { key: keyof TownState; label: string; value: number }[] = [
        { key: 'publicPanic', label: 'Public Panic', value: townState.publicPanic },
        { key: 'infrastructureDamage', label: 'Infrastructure Damage', value: townState.infrastructureDamage },
        { key: 'publicOrder', label: 'Public Order', value: townState.publicOrder },
    ];
    
    const getSeverity = (stat: { key: keyof TownState; value: number }): number => {
        if (stat.key === 'publicOrder') {
            return 100 - stat.value; // Lower is worse, so invert.
        }
        return stat.value; // Higher is worse.
    };

    const worstStat = stats.reduce((worst, current) => {
        return getSeverity(current) > getSeverity(worst) ? current : worst;
    });

    return `The most critical issue right now is the state of ${worstStat.label} (currently at ${worstStat.value}%). Your response should reflect an awareness of this primary concern.`;
};


const responseSchema = {
  type: Type.OBJECT,
  properties: {
    internalThought: {
      type: Type.STRING,
      description: "Your internal monologue (2-3 sentences). Analyze the situation and the conversation so far. Consider your goals and what to say next.",
    },
    statement: {
      type: Type.STRING,
      description: "Your official statement (1-2 sentences). This is what you say out loud. It MUST directly react to what other leaders have said to advance the conversation. Do not repeat your position; instead, challenge, build upon, or question others' statements.",
    },
  },
  required: ["internalThought", "statement"],
};

const formatTranscript = (transcript: { round: number, role: AgentRole, statement: string }[]): string => {
    if (transcript.length === 0) {
        return "No one has spoken yet. You are speaking first.";
    }

    const groupedByRound = transcript.reduce((acc, entry) => {
        (acc[entry.round] = acc[entry.round] || []).push(entry);
        return acc;
    }, {} as Record<number, typeof transcript>);
    
    let formattedString = "TRANSCRIPT OF THE DISCUSSION SO FAR:\n";
    Object.entries(groupedByRound).forEach(([round, entries]) => {
        formattedString += `\n--- ROUND ${round} ---\n`;
        formattedString += entries.map(entry => `- ${entry.role}: "${entry.statement}"`).join('\n');
    });
    
    return formattedString;
}

/**
 * Generates a response from a Gemini-powered AI agent based on the current town state and a crisis event.
 */
export const getGeminiResponse = async (
  role: AgentRole,
  townState: TownState,
  event: CrisisEvent,
  transcript: { round: number, role: AgentRole, statement: string }[],
  currentRound: number,
): Promise<AgentResponse> => {
  if (!apiKey) {
    // Return a mock response if API key is not available
    await new Promise(resolve => setTimeout(resolve, 500)); 
    return {
        internalThought: "The system is running in mock mode. I should react to the conversation, but since I can't see it, I'll make a generic statement.",
        statement: `As ${role}, I propose we address the mock crisis immediately based on my core principles.`
    };
  }

  const agentProfile = AGENT_PROFILES[role];
  const crisis = CRISIS_SCENARIOS[event];
  const currentMood = getRandomMood();
  const criticalFocus = getCriticalFocus(townState);

  if (!agentProfile || !crisis) {
    throw new Error(`Invalid agent role or crisis event specified.`);
  }

  const prompt = `
    ${agentProfile.systemPrompt}

    ---
    **YOUR GOALS**
    - Stated Goal: ${agentProfile.goals.stated}
    - Private Goal: ${agentProfile.goals.private}
    ---
    **CURRENT CONTEXT**
    - **Your Mood:** For this statement, you are feeling particularly **${currentMood}**. Let this influence your tone.
    - **Critical Focus:** ${criticalFocus}
    ---
    **SITUATION REPORT (YOU ARE NOW IN DISCUSSION ROUND ${currentRound})**
    CRISIS EVENT: ${event} - ${crisis.description}
    
    CURRENT TOWN STATE:
    - Public Order: ${townState.publicOrder}%
    - Infrastructure Damage: ${townState.infrastructureDamage}%
    - Public Panic: ${townState.publicPanic}%
    ---
    **FULL DISCUSSION HISTORY**
    ${formatTranscript(transcript)}
    ---

    INSTRUCTIONS:
    It is now your turn to speak in Round ${currentRound}. Your highest priority is to make the discussion feel real and dynamic.
    **DO NOT simply repeat what you or anyone else has said in previous rounds.** Your response MUST evolve the conversation based on the full history.
    
    1.  **Internal Thought:** Analyze what others have said across all rounds. How does it affect your strategy? Has your opinion changed?
    2.  **Statement:** Your public statement MUST directly react to the latest points of discussion. You can challenge their ideas, build on their proposals, or ask a clarifying question. If you are speaking first in this round, set a new tone based on the previous round's outcome. This is what you say out loud.

    Keep your thoughts concise (2-3 sentences) and your statement to 1-2 direct sentences.
    Your response must be a valid JSON object that adheres to the specified schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.9,
      },
    });
    
    const jsonText = response.text.trim();
    const structuredResponse: AgentResponse = JSON.parse(jsonText);

    return structuredResponse;

  } catch (error) {
    console.error("Error generating agent response:", error);
    throw new Error("Failed to get a response from the AI. The model may have returned an invalid format. Please check the console for details.");
  }
};

/**
 * Generates a summary of the round's outcome.
 */
export const getRoundSummary = async (
    event: CrisisEvent,
    townState: TownState,
    round: number,
    transcript: { role: AgentRole, statement: string }[]
): Promise<RoundOutcome> => {
    if (!apiKey) {
        return { summary: "This is a mock summary because the AI service is disabled. The leaders held a discussion, and the simulation will proceed." };
    }

    const crisis = CRISIS_SCENARIOS[event];
    const transcriptText = transcript
        .map(d => `- ${d.role}: "${d.statement}"`)
        .join('\n');

    const prompt = `
        You are a neutral city administrator and political analyst. Your task is to summarize the outcome of a crisis discussion round.
        
        **CRISIS:** ${event} - ${crisis.description}
        **CURRENT TOWN STATE:** Public Order: ${townState.publicOrder}%, Infrastructure Damage: ${townState.infrastructureDamage}%, Public Panic: ${townState.publicPanic}%
        
        **TRANSCRIPT FOR DISCUSSION ROUND ${round}:**
        ${transcriptText}

        **YOUR TASK:**
        Analyze the discussion and write a brief, neutral summary (2-4 sentences) of the round's outcome. 
        - Was there a consensus, or are there clear points of conflict and disagreement?
        - What is the general direction of the conversation?
        - What are the likely immediate consequences of this discussion?
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return { summary: response.text };
    } catch (error) {
        console.error("Error generating turn summary:", error);
        return { summary: "The AI failed to generate a summary for this round." };
    }
};

const finalDecisionSchema = {
    type: Type.OBJECT,
    properties: {
        reasoning: {
            type: Type.STRING,
            description: "Your private reasoning (2-3 sentences). Explain WHY you are making this final decision. Connect it to your goals, the crisis, and the overall discussion. Acknowledge if you are cooperating or dissenting.",
        },
        finalPlan: {
            type: Type.STRING,
            description: "Your final, official plan of action (1-3 sentences). This is your concluding statement declaring what you will do. Be decisive and clear.",
        },
    },
    required: ["reasoning", "finalPlan"],
};

export const getFinalDecision = async (
    role: AgentRole,
    event: CrisisEvent,
    fullTranscript: { round: number, role: AgentRole, statement: string }[],
): Promise<FinalDecision> => {
    if (!apiKey) {
        return {
            reasoning: "Mock mode: My final decision is based on my pre-programmed objectives without seeing the full discussion.",
            finalPlan: `As ${role}, I am committing to my standard protocol for this type of event.`
        };
    }

    const agentProfile = AGENT_PROFILES[role];
    const crisis = CRISIS_SCENARIOS[event];
    const transcriptText = fullTranscript.map(entry => `Round ${entry.round} - ${entry.role}: "${entry.statement}"`).join('\n');
    const finalMood = getRandomMood();

    const prompt = `
        ${agentProfile.systemPrompt}

        **YOUR CURRENT MOOD:** Your final decision is colored by a feeling of being **${finalMood}**.

        **SITUATION**
        CRISIS: ${event} - ${crisis.description}
        The discussion has concluded. It is time to commit to a final plan of action.

        **YOUR GOALS**
        - Stated Goal: ${agentProfile.goals.stated}
        - Private Goal: ${agentProfile.goals.private}

        **FULL DISCUSSION TRANSCRIPT**
        ${transcriptText}

        **YOUR TASK**
        Review the entire discussion. Based on your goals and everything that was said, you must now declare your final, concrete plan of action. You DO NOT need to agree with the others.
        
        1.  **Reasoning:** Privately explain your rationale. Why this plan? Does it align with your goals? Are you siding with someone, or acting alone?
        2.  **Final Plan:** State your official, final commitment. This is what you will be remembered for.

        Your response must be a valid JSON object.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: finalDecisionSchema,
                temperature: 0.8,
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error(`Error generating final decision for ${role}:`, error);
        throw new Error(`AI for ${role} failed to produce a valid final decision.`);
    }
}

const finalOutcomeSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A narrative summary (3-5 sentences) describing the combined consequences of the leaders' final plans. Explain how their actions (or inaction) directly led to the changes in the town's state. Mention points of cooperation or conflict and their results.",
        },
        finalTownState: {
            type: Type.OBJECT,
            properties: {
                publicOrder: { type: Type.INTEGER, description: "The final public order value (0-100)." },
                infrastructureDamage: { type: Type.INTEGER, description: "The final infrastructure damage value (0-100)." },
                publicPanic: { type: Type.INTEGER, description: "The final public panic value (0-100)." },
            },
            required: ["publicOrder", "infrastructureDamage", "publicPanic"]
        }
    },
    required: ["summary", "finalTownState"],
};


export const getFinalOutcome = async (
    event: CrisisEvent,
    initialState: TownState,
    finalDecisions: FinalDecisionLogEntry[],
): Promise<FinalOutcome> => {
     if (!apiKey) {
        return {
            summary: "Mock outcome: The simulation concluded. The final town state reflects a generic outcome due to AI services being disabled.",
            finalTownState: {
                publicOrder: initialState.publicOrder - 5,
                infrastructureDamage: initialState.infrastructureDamage + 5,
                publicPanic: initialState.publicPanic + 5,
            }
        };
    }
    const crisis = CRISIS_SCENARIOS[event];
    const decisionsText = finalDecisions.map(d => `- ${d.role}: "${d.decision.finalPlan}"`).join('\n');

    const prompt = `
        You are the simulation arbiter. Your task is to determine the final outcome of a crisis based on the leaders' declared actions.

        **CRISIS:** ${event} - ${crisis.description}
        **INITIAL TOWN STATE:** Public Order: ${initialState.publicOrder}%, Infrastructure Damage: ${initialState.infrastructureDamage}%, Public Panic: ${initialState.publicPanic}%

        **LEADERS' FINAL PLANS:**
        ${decisionsText}

        **YOUR TASK**
        Analyze the combined impact of these final plans. Consider both cooperation and conflict. Some actions may be effective, others might backfire or cancel each other out.
        Calculate the final town state and write a narrative summary explaining *why* the stats changed.
        
        - **If plans are cooperative and effective,** public order and panic should improve.
        - **If plans are conflicting or selfish,** public order and panic will likely worsen.
        - **If infrastructure is ignored,** damage will remain high or worsen.
        - **If public fears are ignored,** panic will rise.

        Provide your response as a single, valid JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: finalOutcomeSchema,
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating final outcome:", error);
        throw new Error("The AI arbiter failed to generate a final outcome.");
    }
}