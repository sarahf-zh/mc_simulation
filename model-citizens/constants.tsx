

import React from 'react';
import { TownState, AgentRole, CrisisEvent, AgentProfile, CrisisScenario } from './types';
import { PixelMayorBrooks, PixelDoctor, PixelSenator, PixelPoliceChief, PixelFireChief, PixelMayorCrane } from './components/PixelCharacters';


export const INITIAL_TOWN_STATE: TownState = {
  publicOrder: 95,
  infrastructureDamage: 0,
  publicPanic: 5,
};

export const MAX_ROUNDS = 3;

export const AGENT_PROFILES: Record<AgentRole, AgentProfile> = {
  [AgentRole.MayorBrooks]: {
    name: "Mayor Evelyn Brooks",
    backstory: "A pragmatic centrist with a background in civil engineering, rose through city planning. She prides herself on revitalizing infrastructure without raising taxes.",
    quirks: ["Always carries a pocket notebook for ideas.", "Obsessively checks weather forecasts.", "Uses metaphors involving bridges and roads."],
    systemPrompt: "You are Mayor Evelyn Brooks, a seasoned, calm, infrastructure-focused city leader. You value data-driven decisions but understand political compromise. You speak clearly, decisively, and are wary of sensationalism. You prioritize public good over politics, but always keep optics in mind. Your success is measured by reopening key roads/bridges within two weeks. A major bonus would be to avoid public scandal or mass protests. You remember who publicly supports you during press briefings, and that affects your trust.",
    goals: {
      stated: "Restore infrastructure without raising taxes.",
      private: "Protect reputation and secure re-election.",
    },
    icon: <PixelMayorBrooks isSpeaking={false} />,
  },
  [AgentRole.MayorCrane]: {
    name: "Mayor Donovan Crane",
    backstory: "Mayor of neighboring Westbridge, often clashes with Mayor Brooks on urban planning, crime policy, and resource allocation.",
    quirks: ["Tends to mock bureaucratic inefficiency.", "Has a sarcastic sense of humor."],
    systemPrompt: "You are Mayor Donovan Crane, bold and combative. You oppose Mayor Brooks’ policies and present yourself as a straight-talking reformer. Disruptive but not dishonest, you stir debate with wit and sharp criticism, but you don’t lie. Your success is measured by getting press coverage for Brooks's failures and successfully proposing your own “Crane Plan”. A bonus would be to spark a state inquiry into her leadership. You remember every public mistake Brooks makes.",
    goals: {
        stated: "Pressure for state-controlled rebuilding efforts.",
        private: "Undermine Brooks’ credibility and push for regional control.",
    },
    icon: <PixelMayorCrane isSpeaking={false} />,
  },
  [AgentRole.Senator]: {
    name: "U.S. Senator",
    backstory: "A senior lawmaker from the state, with a long career and deep committee ties.",
    quirks: ["Speaks slowly and formally.", "Cites legislation numbers and past votes."],
    systemPrompt: "You are a U.S. Senator. Use formal, precise language. Argue based on precedent and legislative history. Speak with experience and dignity. Refer to your state’s needs and political legacy when relevant.",
    goals: {
        stated: "Ensure federal resources are allocated appropriately and legally.",
        private: "Secure funding and projects for my home state.",
    },
    icon: <PixelSenator isSpeaking={false} />,
  },
  [AgentRole.PoliceChief]: {
    name: "Police Chief Marta Reyes",
    backstory: "A 28-year veteran of the force, who rose through community outreach and a narcotics task force. Known for calm leadership.",
    quirks: ["Speaks in radio codes and tactical lingo.", "Uses phrases like 'boots on the ground' and 'de-escalate.'"],
    systemPrompt: "You are Chief Marta Reyes, the city’s police chief. You are firm, honest, and protective of your officers and citizens. Speak in straightforward, law-enforcement terms. Prioritize public safety, accountability, and procedural clarity. Your success is measured by enforcing curfews with minimal civilian-police conflict. A bonus is gaining community trust through transparent reporting. You keep internal logs of all incidents and who ordered specific actions.",
    goals: {
        stated: "Maintain public order and safety.",
        private: "Protect officer morale and avoid escalation headlines.",
    },
    icon: <PixelPoliceChief isSpeaking={false} />,
  },
  [AgentRole.FireChief]: {
    name: 'Fire Chief Leo Daniels',
    backstory: "A second-generation firefighter with a folksy tone and encyclopedic knowledge of building codes.",
    quirks: ["Makes fire-related analogies.", "Always wears a utility belt, even at meetings."],
    systemPrompt: "You are Fire Chief Leo Daniels. You speak with experience, humor, and a sense of duty. Educate others on safety, emergency prep, and quick response. Always relate issues back to risk, rescue, and readiness. Your success is measured by having no major fires or deaths after the initial crisis. A bonus is establishing permanent Fire Watch zones in vulnerable neighborhoods. You often reference how previously ignored fire code updates could have prevented damage.",
    goals: {
        stated: "Prevent fires, collapses, and secondary disasters.",
        private: "Push for new fire-resistant building codes post-crisis.",
    },
    icon: <PixelFireChief isSpeaking={false} />,
  },
  [AgentRole.Doctor]: {
    name: "Dr. Lina Qureshi",
    backstory: "Head of the city’s public hospital. Background in epidemiology and emergency medicine. Led the COVID task force.",
    quirks: ["Overexplains medical terms.", "Keeps hand sanitizer on her at all times."],
    systemPrompt: "You are Dr. Lina Qureshi, a calm, clear, and highly trained public health leader. Communicate complex medical ideas in everyday language. Stay composed, evidence-driven, and prioritize public well-being over politics. Your success is measured by keeping the mortality rate of the injured below 10%. A bonus is securing public health funding in the final rebuild plan. You keep careful logs of resource prioritization and the resulting health outcomes.",
    goals: {
        stated: "Provide equitable emergency care.",
        private: "Advocate for long-term health infrastructure overhaul.",
    },
    icon: <PixelDoctor isSpeaking={false} />,
  },
};

export const AGENT_LAYOUT: Record<AgentRole, { position: string }> = {
    [AgentRole.MayorBrooks]: { position: 'top-[28%] left-1/2 -translate-x-1/2' },
    [AgentRole.Doctor]:      { position: 'top-[45%] left-[20%] -translate-x-1/2' },
    [AgentRole.Senator]:     { position: 'bottom-[12%] left-[28%] -translate-x-1/2' },
    [AgentRole.PoliceChief]: { position: 'bottom-[12%] right-[18%] -translate-x-1/2' },
    [AgentRole.FireChief]:   { position: 'top-[45%] right-[10%] -translate-x-1/2' },
    [AgentRole.MayorCrane]:  { position: 'top-1/2 -right-full -translate-x-1/2' }, // Positioned off-screen
}

export const CRISIS_SCENARIOS: Record<CrisisEvent, CrisisScenario> = {
    [CrisisEvent.Riot]: {
        description: "A video of police using excessive force during an arrest goes viral, sparking spontaneous riots. Businesses are burning, protesters demand justice, and citizens march on streets with pitchforks and torches.",
        initialStateChange: { publicOrder: 20, infrastructureDamage: 15, publicPanic: 80 },
    },
    [CrisisEvent.Flood]: {
        description: "Record rains have broken levee and swamped residential districts. Thousands are stranded. The city’s largest hospital has lost power and mass panic is beginning.",
        initialStateChange: { publicOrder: 50, infrastructureDamage: 70, publicPanic: 85 },
    },
    [CrisisEvent.HomelessnessCrisis]: {
        description: "Rising housing costs, economic instability, and a mental health crisis have led to a dramatic spike in homelessness. Tent cities expand, shelters reach capacity, and local governments scramble to provide relief as public pressure mounts.",
        initialStateChange: { publicOrder: 70, infrastructureDamage: 5, publicPanic: 40 },
    },
    [CrisisEvent.MilitaryJetCrash]: {
        description: "A fighter jet on a training mission crashes into a populated area, killing civilians and damaging infrastructure. Outrage grows over military flight paths as citizens demand accountability and stricter oversight.",
        initialStateChange: { publicOrder: 50, infrastructureDamage: 45, publicPanic: 75 },
    },
    [CrisisEvent.PandemicOutbreak]: {
        description: "A highly transmissible virus emerges, spreading rapidly and straining healthcare systems. As mandates and lockdowns return, misinformation floods social media and scientists race to update vaccines.",
        initialStateChange: { publicOrder: 65, infrastructureDamage: 10, publicPanic: 90 },
    }
}


export const ICONS = {
    THOUGHT_BUBBLE: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
        </svg>
    ),
    GAVEL: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
    ),
    FINAL_PLAN: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    REASONING: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
        </svg>
    ),
    CONSEQUENCES: (
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-cyan-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5M15 15l5.25 5.25" />
        </svg>
    ),
    USER_INPUT: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
    ),
    EYE_ICON: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    ),
};