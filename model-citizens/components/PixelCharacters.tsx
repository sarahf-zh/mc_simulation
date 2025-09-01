

import React from 'react';

// A single pixel component for building characters
const P = ({ c, className = '' }: { c: string, className?: string }) => <div className={`${c} w-2 h-2 ${className}`}></div>;

export interface PixelCharacterProps {
    isSpeaking: boolean;
    isIcon?: boolean;
}

const CharacterWrapper: React.FC<{ children: React.ReactNode, isSpeaking: boolean, isIcon?: boolean }> = ({ children, isSpeaking, isIcon }) => (
    <div className={`
        ${isIcon ? 'w-10 h-16' : 'w-20 h-32'} 
        relative flex flex-col items-center justify-center 
        transition-all duration-300 ease-in-out
        ${isSpeaking ? 'animate-bounce-slow drop-shadow-[0_5px_15px_rgba(255,255,255,0.4)]' : ''}
    `} style={{ transform: isSpeaking ? 'translateY(-5px)' : 'translateY(0)'}}>
        {children}
    </div>
)

export const PixelMayorBrooks: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
        skin: 'bg-[#f8d7c4]',
        hair: 'bg-[#2d3748]',
        suit: 'bg-blue-600',
        shirt: 'bg-white',
        darkSuit: 'bg-blue-800'
    };
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      {/* Hair */}
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      {/* Face */}
      <div className="flex -mt-0.5"><P c={s.hair}/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={'bg-black'}/><P c={s.skin}/><P c={'bg-black'}/><P c={s.skin}/></div>
      {/* Body */}
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.shirt}/><P c={s.shirt}/><P c={s.shirt}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c={s.darkSuit}/><P c={s.suit}/><P c={s.shirt}/><P c={s.suit}/><P c={s.darkSuit}/></div>
      <div className="flex -mt-0.5"><P c={s.darkSuit}/><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/><P c={s.darkSuit}/></div>
      {/* Legs */}
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.darkSuit}/><P c="bg-transparent"/><P c={s.darkSuit}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};

export const PixelDoctor: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
      skin: 'bg-[#a1662f]',
      hair: 'bg-[#1a202c]',
      coat: 'bg-white',
      scrubs: 'bg-teal-500',
      darkcoat: 'bg-slate-300'
    }
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.hair}/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/></div>
      <div className="flex -mt-0.5"><P c={s.coat}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.coat}/></div>
      <div className="flex -mt-0.5"><P c={s.darkcoat}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.darkcoat}/></div>
      <div className="flex -mt-0.5"><P c={s.darkcoat}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.darkcoat}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.scrubs}/><P c={s.scrubs}/><P c={s.scrubs}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};

export const PixelSenator: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
        skin: 'bg-[#f2d3b8]',
        hair: 'bg-[#4a301a]',
        suit: 'bg-slate-700',
        shirt: 'bg-white',
        tie: 'bg-red-700'
    }
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.hair}/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/></div>
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.shirt}/><P c={s.tie}/><P c={s.shirt}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.suit}/><P c={s.tie}/><P c={s.suit}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.suit}/><P c="bg-transparent"/><P c={s.suit}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};

export const PixelPoliceChief: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
        skin: 'bg-[#d9a077]',
        hair: 'bg-[#2d3748]',
        uniform: 'bg-indigo-900',
        darkuni: 'bg-indigo-900/70',
        badge: 'bg-yellow-400'
    }
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.hair}/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/></div>
      <div className="flex -mt-0.5"><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/></div>
      <div className="flex -mt-0.5"><P c={s.darkuni}/><P c={s.badge}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.darkuni}/></div>
      <div className="flex -mt-0.5"><P c={s.darkuni}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.darkuni}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.uniform}/><P c="bg-transparent"/><P c={s.uniform}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};

export const PixelFireChief: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
        skin: 'bg-[#8c5a2b]',
        hair: 'bg-black',
        uniform: 'bg-red-800',
        stripe: 'bg-yellow-400',
        darkuni: 'bg-red-900',
    }
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c="bg-transparent"/></div>
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/><P c={s.hair}/><P c={s.skin}/></div>
      <div className="flex -mt-0.5"><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/></div>
      <div className="flex -mt-0.5"><P c={s.darkuni}/><P c={s.stripe}/><P c={s.stripe}/><P c={s.stripe}/><P c={s.darkuni}/></div>
      <div className="flex -mt-0.5"><P c={s.darkuni}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.uniform}/><P c={s.darkuni}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.uniform}/><P c="bg-transparent"/><P c={s.uniform}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};

// Rival mayor, intentionally different style
export const PixelMayorCrane: React.FC<PixelCharacterProps> = ({ isSpeaking, isIcon = false }) => {
    const s = {
        skin: 'bg-[#f2d3b8]',
        hair: 'bg-slate-800',
        suit: 'bg-green-800',
        shirt: 'bg-white',
        tie: 'bg-yellow-400'
    }
  return (
    <CharacterWrapper isSpeaking={isSpeaking} isIcon={isIcon}>
      {/* Hair */}
      <div className="flex"><P c={s.hair}/><P c={s.hair}/><P c={s.hair}/></div>
      <div className="flex -mt-0.5"><P c={s.hair}/><P c={s.skin}/><P c={s.skin}/><P c={s.skin}/><P c={s.hair}/></div>
      {/* Face */}
      <div className="flex -mt-0.5"><P c={s.skin}/><P c={'bg-black'}/><P c={s.skin}/><P c={'bg-black'}/><P c={s.skin}/></div>
      {/* Body */}
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.shirt}/><P c={s.tie}/><P c={s.shirt}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.suit}/><P c={s.tie}/><P c={s.suit}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/><P c={s.suit}/></div>
      <div className="flex -mt-0.5"><P c="bg-transparent"/><P c={s.suit}/><P c="bg-transparent"/><P c={s.suit}/><P c="bg-transparent"/></div>
    </CharacterWrapper>
  );
};