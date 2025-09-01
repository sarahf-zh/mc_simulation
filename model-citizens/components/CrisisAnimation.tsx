

import React from 'react';
import { CrisisEvent } from '../types';

// --- SCENE GENERATION using CSS Gradients to create pixel art patterns ---
const createPixelPattern = (pixels: string[], width: number, height: number, pixelSize: number = 2) => {
    const canvas = document.createElement('canvas');
    canvas.width = width * pixelSize;
    canvas.height = height * pixelSize;
    const ctx = canvas.getContext('2d')!;
    pixels.forEach((hex, i) => {
        const x = i % width;
        const y = Math.floor(i / width);
        if (hex !== 'transparent') {
            ctx.fillStyle = hex;
            ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
    });
    return canvas.toDataURL();
};

const staticCityPixels = Array(256 * 192).fill('transparent');

for (let i = 0; i < staticCityPixels.length; i++) {
    const x = i % 256;
    const y = Math.floor(i / 256);

    // Sky
    if (y < 100) {
        staticCityPixels[i] = '#374151'; // Stormy sky
        if (Math.random() < 0.05) staticCityPixels[i] = '#4b5563'; // Clouds
    }
    
    // Road
    if (y > 170) {
        staticCityPixels[i] = '#4b5563'; // Road
        if (y > 175 && x % 20 > 10) staticCityPixels[i] = '#f59e0b'; // Yellow lines
    }

    // Buildings
    // Building 1 (left)
    if (x > 20 && x < 80 && y > 80 && y < 171) {
        staticCityPixels[i] = '#991b1b'; // Red brick
        if ((x % 10 > 2 && x % 10 < 8) && (y % 12 > 4 && y % 12 < 10)) {
            staticCityPixels[i] = '#fef08a'; // Lit window
        }
    }
    // Building 2 (middle)
    if (x > 90 && x < 160 && y > 60 && y < 171) {
        staticCityPixels[i] = '#64748b'; // Grey concrete
         if ((x % 12 > 3 && x % 12 < 9) && (y % 15 > 5 && y % 15 < 12) && Math.random() > 0.3) {
            staticCityPixels[i] = '#a78bfa'; // Purpleish light
        }
    }
    // Building 3 (right)
    if (x > 170 && x < 240 && y > 90 && y < 171) {
        staticCityPixels[i] = '#b45309'; // Brown brick
        if ((x % 8 > 2 && x % 8 < 6) && (y % 10 > 3 && y % 10 < 8) && Math.random() > 0.5) {
            staticCityPixels[i] = '#fef08a'; // Lit window
        }
    }
}
const staticCityUrl = createPixelPattern(staticCityPixels, 256, 192, 2);


const FloodAnimation: React.FC = () => {
    return (
        <div className="relative w-full h-full overflow-hidden bg-slate-900">
            {/* Static City Backdrop */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url(${staticCityUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center bottom',
                }}
            />
            
            {/* Rising Water Element */}
            <div 
                className="absolute bottom-0 left-0 w-full bg-blue-600/70 backdrop-blur-[2px] animate-rise-water"
                style={{ borderTop: '4px solid rgba(96, 165, 250, 0.9)' }}
            />

            {/* Lightning overlay */}
            <div className="absolute inset-0 bg-white/80 animate-lightning" style={{ zIndex: 50 }}></div>
        </div>
    );
};

// --- HOMELESSNESS SCENE ---
const homelessPixels = Array(256 * 192).fill('#27272a'); // A dark, neutral night color

for (let i = 0; i < homelessPixels.length; i++) {
    const x = i % 256;
    const y = Math.floor(i / 256);

    // Street and Sidewalk
    if (y > 165) homelessPixels[i] = '#18181b'; // Street
    else if (y > 160) homelessPixels[i] = '#404040'; // Sidewalk curb
    else if (y > 150) homelessPixels[i] = '#52525b'; // sidewalk

    // Building Wall
    if (y > 40 && y <= 150) homelessPixels[i] = '#374151'; // Dreary blue-grey wall

    // Shutter door
    if (x > 20 && x < 80 && y > 90 && y <= 150) {
        homelessPixels[i] = '#4b5563'; // Shutter color
        if (y % 6 === 0) homelessPixels[i] = '#2d3748'; // Shutter lines
    }

    // Upper window
    if (x > 180 && x < 230 && y > 60 && y < 90) {
        homelessPixels[i] = '#111827'; // Dark window
        if (x > 182 && x < 228 && y > 62 && y < 88) {
             homelessPixels[i] = '#1f2937'; // Inner pane
        }
    }

    // Streetlight Pole
    if (x > 95 && x < 101 && y > 50 && y < 160) homelessPixels[i] = '#2f3136';
    // Streetlight Arm
    if (x > 95 && x < 125 && y > 50 && y < 56) homelessPixels[i] = '#2f3136';

    // Bench
    // Bench Legs
    if ((x > 138 && x < 144 || x > 200 && x < 206) && y > 145 && y < 155) homelessPixels[i] = '#3a3a3a';
    // Bench Seat
    if (x > 135 && x < 210 && y > 140 && y < 150) homelessPixels[i] = '#8b4513';
    // Bench Back
    if (x > 135 && x < 210 && y > 130 && y < 133) homelessPixels[i] = '#654321';
    if (x > 135 && x < 210 && y > 135 && y < 138) homelessPixels[i] = '#654321';


    // Person on bench
    const personX = x - 165;
    const personY = y - 118;
    // Head
    if(personX >= 0 && personX < 10 && personY >= -5 && personY < 0) homelessPixels[i] = '#2a2a2a'; // Hair
    if(personX >= 1 && personX < 9 && personY >= 0 && personY < 6) {
        homelessPixels[i] = '#e0ac69'; // Face skin
        // Eyes
        if (personY === 2 && (personX === 3 || personX === 6)) {
            homelessPixels[i] = '#2a2a2a';
        }
        // Mouth
        if (personY === 4 && (personX >= 3 && personX <= 6)) {
             homelessPixels[i] = '#2a2a2a';
        }
    }
    // Body (jacket)
    if(personX >= -5 && personX < 15 && personY >= 6 && personY < 18) homelessPixels[i] = '#556b2f'; // Jacket torso
    if(personX >= -2 && personX < 12 && personY >= 18 && y < 142) homelessPixels[i] = '#4a4a4a'; // Legs
    
    // Cardboard Sign
    if(personX >= 8 && personX < 22 && personY >= 10 && personY < 20) {
        homelessPixels[i] = '#d2b48c'; // Sign
        if (personX === 8 || personX === 21 || personY === 10 || personY === 19) {
            homelessPixels[i] = '#a0522d'; // Sign border
        }
    }
}
const homelessUrl = createPixelPattern(homelessPixels, 256, 192, 2);

const HomelessnessAnimation: React.FC = () => {
    return (
        <div className="relative w-full h-full overflow-hidden bg-slate-900">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url(${homelessUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center bottom',
                }}
            />
            {/* Flicker effect for streetlight */}
            <div 
                className="absolute animate-flicker-slow"
                style={{
                    top: 'calc(40 / 192 * 100%)', // Positioned near the lamp
                    left: 'calc(95 / 256 * 100%)',
                    width: '150px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(253, 249, 150, 0.15) 0%, rgba(253, 249, 150, 0) 60%)',
                }}
            ></div>
        </div>
    );
};


const MilitaryJetCrashAnimation: React.FC = () => {
    const PixelArtHouse: React.FC<{ bottom: string; left: string; width: string; height: string; wallColor: string; roofColor: string; zIndex?: number }> = 
    ({ bottom, left, width, height, wallColor, roofColor, zIndex }) => (
        <div className="absolute" style={{ bottom, left, width, height, zIndex: zIndex || 1 }}>
            <div className="w-full h-full flex flex-col items-center">
                <div className={`${roofColor} w-full h-1/3`} style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}></div>
                <div className={`${wallColor} w-[80%] h-2/3 flex flex-wrap p-1 gap-1 justify-center items-center`}>
                    <div className="w-1/3 h-1/3 bg-cyan-900/50"></div>
                    <div className="w-1/3 h-1/3 bg-cyan-900/50"></div>
                </div>
            </div>
        </div>
    );

    const PixelArtJet: React.FC = () => (
        <div style={{ width: '150px', height: '60px', position: 'relative', filter: 'drop-shadow(5px 5px 3px rgba(0,0,0,0.4))' }}>
            {/* Wings and body created with divs */}
            <div className="absolute left-[40px] top-[26px] w-[100px] h-[10px] bg-gray-200 border-2 border-gray-400" style={{ transform: 'rotate(10deg)', transformOrigin: 'top left' }}></div>
            <div className="absolute left-[45px] top-[14px] w-[80px] h-[8px] bg-gray-300 border border-gray-500" style={{ transform: 'rotate(-10deg)', transformOrigin: 'bottom left' }}></div>
            {/* Fuselage */}
            <div className="absolute left-[10px] top-[20px] w-[130px] h-[16px] bg-gray-200 rounded-full border-t border-b-2 border-gray-400"></div>
            {/* Cockpit */}
            <div className="absolute left-[10px] top-[16px] w-[30px] h-[8px] bg-gray-800 rounded-t-full border border-gray-500"></div>
            {/* Tail */}
            <div className="absolute right-[5px] top-[5px] w-[12px] h-[25px] bg-gray-200 border-b border-l border-gray-400" style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}></div>
        </div>
    );

    return (
        <div className="relative w-full h-full overflow-hidden bg-sky-400">
            {/* Background */}
            <div className="absolute bottom-0 w-full h-1/2 bg-green-700"></div>
            <div className="absolute bottom-0 w-full h-1/3 bg-green-600" style={{ clipPath: 'ellipse(150% 100% at 50% 100%)' }}></div>
            
            {/* Houses */}
            <PixelArtHouse bottom="48%" left="20%" width="8%" height="10%" wallColor="bg-[#8B4513]" roofColor="bg-[#A52A2A]" />
            <PixelArtHouse bottom="32%" left="40%" width="10%" height="12%" wallColor="bg-[#696969]" roofColor="bg-[#3a3a3a]" />
            <PixelArtHouse bottom="30%" left="5%" width="12%" height="15%" wallColor="bg-[#D2B48C]" roofColor="bg-[#8b4513]" />
            
            <div id="crash-house-container" className="absolute" style={{ bottom: '28%', left: '65%', width: '15%', height: '18%', zIndex: 10 }}>
                <PixelArtHouse bottom="0" left="0" width="100%" height="100%" wallColor="bg-[#A52A2A]" roofColor="bg-[#5a1d1d]" />
            </div>
            
            {/* Animated elements container */}
            <div className="absolute w-full h-full">
                {/* Smoke & Explosion */}
                <div className="absolute bottom-[30%] left-[66%] w-[20%] h-[20%]">
                    <div className="absolute inset-0 bg-orange-500 rounded-full animate-explode blur-lg"></div>
                    <div className="absolute inset-0 bg-yellow-400 rounded-full animate-explode blur-xl" style={{animationDelay: '2.5s', animationDuration: '1s'}}></div>
                    <div className="absolute inset-0 bg-gray-800/80 rounded-full animate-smoke-plume blur-xl"></div>
                    <div className="absolute inset-0 bg-gray-700/70 rounded-full animate-smoke-plume blur-2xl" style={{animationDelay: '2.8s'}}></div>
                </div>

                {/* The Jet */}
                <div className="absolute top-0 left-0 animate-fly-and-crash z-20">
                    <PixelArtJet />
                </div>
            </div>
        </div>
    );
};

const RiotAnimation: React.FC = () => {
    const Flame: React.FC<{delay?: string}> = ({delay = '0s'}) => (
        <div className="absolute w-full h-full flex items-end justify-center">
            <div className="w-3/4 h-full relative">
                <div className="absolute bottom-0 left-[25%] w-1/2 h-full bg-orange-500 rounded-t-lg" style={{ animation: `fire-flicker 0.4s ${delay} infinite ease-in-out`}}></div>
                <div className="absolute bottom-0 left-[37.5%] w-1/4 h-3/4 bg-yellow-400 rounded-t-md" style={{ animation: `fire-flicker 0.3s ${delay} infinite ease-in-out`}}></div>
            </div>
        </div>
    );

    const Pitchfork: React.FC = () => (
        <div className="absolute -top-6 -left-1 flex flex-col items-center w-4 h-10">
            <div className="flex items-end h-3">
                <div className="w-px h-full bg-slate-400 transform -rotate-45 origin-bottom"></div>
                <div className="w-px h-full bg-slate-400 mx-px"></div>
                <div className="w-px h-full bg-slate-400 transform rotate-45 origin-bottom"></div>
            </div>
            <div className="w-px h-8 bg-amber-800"></div>
        </div>
    );

    const Torch: React.FC = () => (
         <div className="absolute -top-7 -left-1 w-4 h-10">
            <div className="w-full h-4 relative"><Flame delay={`${Math.random() * 0.5}s`} /></div>
            <div className="w-px h-6 bg-amber-800 mx-auto"></div>
         </div>
    );

    const protesters = Array.from({ length: 15 }).map((_, i) => {
        const rand = Math.random();
        return {
            id: i,
            shirtColor: ['bg-red-700', 'bg-blue-700', 'bg-green-700', 'bg-yellow-600', 'bg-purple-700', 'bg-slate-700'][i % 6],
            skinColor: ['bg-[#f2d3b8]', 'bg-[#d9a077]'][i % 2],
            hairColor: ['bg-black', 'bg-[#4a301a]', 'bg-[#2d3748]'][i % 3],
            left: `${2 + i * 6.5}%`,
            animationDelay: `${(i * 0.13)}s`,
            holding: rand < 0.3 ? 'pitchfork' : rand < 0.6 ? 'torch' : 'raisedArm',
        };
    });

    return (
        <div className="relative w-full h-full overflow-hidden bg-sky-500">
            {/* Background elements */}
            <div className="absolute w-full h-1/2 bottom-0 bg-slate-500"></div> {/* Street */}

            {/* Buildings */}
            <div className="absolute bottom-[20%] left-[-2%] w-[20%] h-[60%] bg-[#6b4633] flex flex-col p-1 space-y-2">
                {Array(4).fill(0).map((_, r) => <div key={r} className="flex-grow flex justify-around">{Array(2).fill(0).map((_,c) => <div key={c} className="w-6 h-6 bg-black/50"></div>)}</div>)}
            </div>
            <div className="absolute bottom-[20%] left-[18%] w-[25%] h-[70%] bg-slate-700 flex flex-col p-1 space-y-1">
                <div className="w-full h-4 bg-slate-800"></div>
                 {Array(5).fill(0).map((_, r) => <div key={r} className="flex-grow flex justify-around">{Array(3).fill(0).map((_,c) => <div key={c} className="w-6 h-6 bg-black/50 relative">{ c===1 && r===2 && <Flame /> }</div>)}</div>)}
            </div>
            <div className="absolute bottom-[20%] left-[43%] w-[20%] h-[65%] bg-stone-600 flex flex-col p-1 space-y-2">
                 {Array(4).fill(0).map((_, r) => <div key={r} className="flex-grow flex justify-around">{Array(2).fill(0).map((_,c) => <div key={c} className="w-6 h-6 bg-yellow-300/30"></div>)}</div>)}
            </div>
            <div className="absolute bottom-[20%] left-[63%] w-[15%] h-[75%] bg-purple-900 flex flex-col p-1 space-y-2">
                 {Array(6).fill(0).map((_, r) => <div key={r} className="flex-grow flex justify-around">{Array(1).fill(0).map((_,c) => <div key={c} className="w-8 h-6 bg-black/50"></div>)}</div>)}
            </div>
            <div className="absolute bottom-[20%] left-[78%] w-[24%] h-[68%] bg-slate-800 flex flex-col p-1 space-y-2">
                <div className="w-full h-4 bg-slate-900"></div>
                 {Array(5).fill(0).map((_, r) => <div key={r} className="flex-grow flex justify-around">{Array(2).fill(0).map((_,c) => <div key={c} className="w-6 h-6 bg-black/50"></div>)}</div>)}
            </div>
            
            {/* Flashing Sign */}
             <div className="absolute top-[18%] left-[70%]">
                <div className="w-24 h-4 bg-gray-800 animate-riot-light-flash"></div>
            </div>

            {/* Crowd */}
            <div className="absolute bottom-[18%] w-full h-[40%]">
                {protesters.map(p => (
                    <div 
                        key={p.id}
                        className="absolute bottom-0 animate-crowd-bob flex flex-col items-center"
                        style={{ left: p.left, animationDelay: p.animationDelay, height: '60px', width: '24px' }}
                    >
                        {/* Held Item */}
                        {p.holding === 'raisedArm' && <div style={{width: '6px', height: '14px'}} className={`${p.skinColor} absolute top-0 -left-1`}></div>}
                        {p.holding === 'pitchfork' && <Pitchfork />}
                        {p.holding === 'torch' && <Torch />}
                        
                        {/* Head */}
                        <div style={{width: '12px', height: '12px'}} className={`${p.hairColor} rounded-t-sm`}></div>
                        <div style={{width: '12px', height: '4px'}} className={`${p.skinColor} -mt-px`}></div>
                        {/* Body */}
                        <div style={{width: '14px', height: '20px'}} className={`${p.shirtColor} -mt-px`}></div>
                        {/* Legs */}
                        <div className="flex -mt-px">
                           <div style={{width: '7px', height: '24px'}} className="bg-slate-900"></div>
                           <div style={{width: '7px', height: '24px'}} className="bg-slate-800"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- PANDEMIC SCENE ---
const VirusParticle: React.FC = () => (
    <div className="w-3 h-3 relative">
        <div className="absolute w-[6px] h-[6px] bg-green-400/80 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        {/* Spikes */}
        <div className="absolute w-px h-1 bg-green-300/80 top-0 left-1/2 -translate-x-1/2"></div>
        <div className="absolute w-px h-1 bg-green-300/80 bottom-0 left-1/2 -translate-x-1/2"></div>
        <div className="absolute w-1 h-px bg-green-300/80 left-0 top-1/2 -translate-y-1/2"></div>
        <div className="absolute w-1 h-px bg-green-300/80 right-0 top-1/2 -translate-y-1/2"></div>
    </div>
);

const pandemicPixels = Array(256 * 192).fill('#2d3748'); // Dark, hazy sky

for (let i = 0; i < pandemicPixels.length; i++) {
    const x = i % 256;
    const y = Math.floor(i / 256);
    
    // Street
    if (y > 150) pandemicPixels[i] = '#374151';
    if (y > 150 && (y % 25 < 2 || (x % 40 > 20 && x % 40 < 22))) pandemicPixels[i] = '#4b5563'; // Cobblestone effect
    if (y > 165 && (x % 50 > 45 || x % 50 < 2)) pandemicPixels[i] = '#facc15'; // Road lines

    // Buildings (similar to video)
    // Left Red Building
    if (x > 0 && x < 60 && y > 70 && y <= 150) {
        pandemicPixels[i] = '#7f1d1d';
        if ((x > 10 && x < 25 || x > 35 && x < 50) && (y % 20 > 5 && y % 20 < 15)) pandemicPixels[i] = '#111827'; // Windows
    }
    // Middle Grey Building
    if (x > 65 && x < 130 && y > 50 && y <= 150) {
        pandemicPixels[i] = '#4b5563';
        if ((x > 75 && x < 90 || x > 100 && x < 115) && (y % 18 > 4 && y % 18 < 14)) pandemicPixels[i] = '#111827'; // Windows
    }
     // Right Red Building
    if (x > 180 && x < 256 && y > 75 && y <= 150) {
        pandemicPixels[i] = '#9a3412';
        if ((x > 190 && x < 205 || x > 215 && x < 230) && (y % 20 > 5 && y % 20 < 15)) pandemicPixels[i] = '#111827'; // Windows
    }

    // Signs
    // "CLSS" Sign
    if(x > 68 && x < 95 && y > 100 && y < 115) pandemicPixels[i] = '#ffffff';
    if(x > 70 && x < 93 && y > 102 && y < 113) pandemicPixels[i] = '#111827';
    // "OEED" Sign
    if(x > 175 && x < 205 && y > 110 && y < 125) pandemicPixels[i] = '#facc15';
    if(x > 177 && x < 203 && y > 112 && y < 123) pandemicPixels[i] = '#111827';
    // Small yellow diamond with caution sign
    if(x > 90 && x < 110 && y > 130 && y < 145) {
        const cx = 100, cy = 137.5;
        if(Math.abs(x - cx) + Math.abs(y-cy) < 10) {
             pandemicPixels[i] = '#facc15'; // yellow background
            // Add exclamation mark
            const markX = x - cx;
            const markY = y - cy;
            // top dot
            if(Math.abs(markX) < 1.5 && markY > -3 && markY < -1) {
                pandemicPixels[i] = '#111827'; // black
            }
            // bottom line
            if(Math.abs(markX) < 1.5 && markY > 0 && markY < 5) {
                pandemicPixels[i] = '#111827'; // black
            }
        }
    }

    // Overhead Wires
    if (Math.abs(y - (30 + x * 0.1)) < 1) pandemicPixels[i] = '#111827';
    if (Math.abs(y - (40 - x * 0.05)) < 1) pandemicPixels[i] = '#111827';
}
const pandemicUrl = createPixelPattern(pandemicPixels, 256, 192, 2);

const PandemicAnimation: React.FC = () => {
    const particles = Array.from({length: 30}).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 10}s`,
        duration: `${5 + Math.random() * 5}s`
    }));

    return (
        <div className="relative w-full h-full overflow-hidden bg-slate-900">
             <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url(${pandemicUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center bottom',
                }}
            />
            {/* Green Haze Overlay */}
             <div className="absolute inset-0 bg-green-500/10 animate-green-haze" style={{
                 background: 'radial-gradient(circle, rgba(74, 222, 128, 0.2) 0%, rgba(39, 39, 42, 0.3) 100%)'
             }}></div>

             {/* Floating Particles */}
             {particles.map(p => (
                 <div key={p.id} 
                    className="absolute animate-float-particle"
                    style={{
                        top: p.top,
                        left: p.left,
                        animationDelay: p.delay,
                        animationDuration: p.duration
                    }}
                 >
                    <VirusParticle />
                </div>
             ))}
        </div>
    )
}


const CrisisAnimation: React.FC<{ event: CrisisEvent | null }> = ({ event }) => {
    switch (event) {
        case CrisisEvent.Flood:
            return <FloodAnimation />;
        
        case CrisisEvent.HomelessnessCrisis:
            return <HomelessnessAnimation />;

        case CrisisEvent.MilitaryJetCrash:
            return <MilitaryJetCrashAnimation />;

        case CrisisEvent.Riot:
            return <RiotAnimation />;

        case CrisisEvent.PandemicOutbreak:
            return <PandemicAnimation />;
            
        default:
            return (
                <div className="w-full h-full bg-slate-800 flex justify-center items-center text-center p-8">
                    <p className="text-xl font-pixel">The situation is unfolding...</p>
                </div>
            );
    }
};

export default CrisisAnimation;