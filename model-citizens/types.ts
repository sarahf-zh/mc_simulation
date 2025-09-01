export interface TownState {
  publicOrder: number; // as a percentage, where 100 is perfect order
  infrastructureDamage: number; // as a percentage, where 100 is total destruction
  publicPanic: number; // as a percentage
}

export interface AgentResponse {
  internalThought: string;
  statement: string;
}

export interface RoundOutcome {
  summary: string;
}

export interface FinalDecision {
  reasoning: string;
  finalPlan: string;
}

export interface FinalOutcome {
  summary: string;
  finalTownState: TownState;
}


export interface DiscussionLogEntry {
  round: number;
  role: AgentRole;
  response: AgentResponse;
}

export interface FinalDecisionLogEntry {
  role: AgentRole;
  decision: FinalDecision;
}

export enum GameState {
  HomeScreen,
  RoleSelection,
  EventSelection,
  Transition,
  Simulation,
  RoundSummary,
  FinalDecision,
  EndScreen,
  TownDetails,
}

export enum AgentRole {
  MayorBrooks = "Mayor Evelyn Brooks",
  MayorCrane = "Mayor Donovan Crane",
  Senator = "U.S. Senator",
  PoliceChief = "Police Chief Marta Reyes",
  FireChief = "Fire Chief Leo Daniels",
  Doctor = "Dr. Lina Qureshi",
}

export enum CrisisEvent {
  Riot = "Riot at Capitol Square",
  Flood = "Historic Flood Submerges River Valley",
  HomelessnessCrisis = "Surge in Urban Homelessness Overwhelms Cities",
  MilitaryJetCrash = "Military Jet Crashes into Civilian Zone",
  PandemicOutbreak = "New Pandemic Strains Healthcare Systems Worldwide",
}

export interface AgentProfile {
  name: string;
  backstory: string;
  quirks: string[];
  systemPrompt: string;
  goals: {
    stated: string;
    private: string;
  };
  icon: React.ReactNode;
}

export interface CrisisScenario {
    description: string;
    initialStateChange: Partial<TownState>;
}