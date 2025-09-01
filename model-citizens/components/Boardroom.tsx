

import React from 'react';

const Boardroom = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-[#5c3c21] relative w-full h-full overflow-hidden" style={{
        // Wall texture
        backgroundImage: `linear-gradient(rgba(0,0,0,0.2) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.2) 2px, transparent 2px)`,
        backgroundSize: '32px 32px',
    }}>
        {/* Ceiling */}
        <div className="absolute top-0 left-0 w-full h-[25%] bg-[#4a301a] shadow-inner-lg">
             <div className="absolute top-4 left-1/4 w-1/2 h-4 bg-yellow-300/80 rounded-full blur-md"></div>
             <div className="absolute top-5 left-1/4 w-1/2 h-2 bg-yellow-200/90 rounded-full"></div>

             <div className="absolute top-8 left-[30%] w-8 h-4 bg-[#3d2715] border-2 border-black/50"></div>
             <div className="absolute top-8 left-[45%] w-8 h-4 bg-[#3d2715] border-2 border-black/50"></div>
             <div className="absolute top-8 left-[60%] w-8 h-4 bg-[#3d2715] border-2 border-black/50"></div>
        </div>

        {/* Floor */}
         <div className="absolute bottom-0 left-0 w-full h-[10%] bg-[#4a301a]"></div>

        {/* Whiteboard */}
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[35%] h-[18%] bg-slate-200/90 border-8 border-[#3d2715] rounded-md shadow-lg flex items-center justify-center p-2">
             <p className="font-pixel text-slate-500 text-[8px] sm:text-xs md:text-sm text-center">TOWN COUNCIL</p>
        </div>
        
        {/* Table */}
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] bg-[#a1662f] rounded-[3rem] shadow-2xl border-8 border-t-4 border-[#6e4720]">
             <div className="w-full h-full bg-black/10 rounded-[2.5rem]"></div>
        </div>

        <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[48%] bg-[#a1662f] rounded-[3rem] shadow-inner border-8 border-transparent">
             <div className="w-full h-full bg-black/10 rounded-[2.5rem]"></div>
        </div>

        
         {/* Plant */}
        <div className="absolute bottom-[8%] left-8 hidden md:block z-20">
            <div className="w-20 h-20 bg-green-700/90 rounded-full border-4 border-green-900/50 relative">
                <div className="w-16 h-16 bg-green-600/90 absolute -top-4 -right-4 rounded-full"></div>
                <div className="w-12 h-12 bg-green-800/90 absolute -bottom-2 -left-2 rounded-full"></div>
            </div>
            <div className="w-16 h-12 bg-[#5a3a1f] rounded-t-lg -mt-8 ml-2"></div>
        </div>
        
        {/* Clock */}
        <div className="absolute top-[10%] right-8 w-16 h-16 bg-slate-200 rounded-full border-4 border-[#3d2715] flex items-center justify-center shadow-md hidden md:flex">
            <div className="w-1 h-5 bg-black absolute top-3.5 left-1/2 -translate-x-1/2 origin-bottom rotate-45"></div>
            <div className="w-1 h-3 bg-black absolute top-[22px] left-1/2 -translate-x-1/2 origin-bottom -rotate-12"></div>
            <div className="w-2 h-2 bg-black rounded-full z-10"></div>
        </div>

        {children}
    </div>
  );
};

export default Boardroom;
