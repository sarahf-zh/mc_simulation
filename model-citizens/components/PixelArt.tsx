import React from 'react';

export const PixelHouse: React.FC<{ wallColor: string, roofColor: string, className?: string }> = ({ wallColor, roofColor, className = '' }) => (
    <div className={`flex flex-col items-center mx-2 ${className}`}>
        <div className={`${roofColor} w-24 h-12`} style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}></div>
        <div className={`${wallColor} w-20 h-16 flex justify-center items-end p-1`}>
            <div className="bg-stone-700 w-4 h-8"></div>
        </div>
    </div>
);

export const PixelTree: React.FC<{ className?: string }> = ({ className = '' }) => (
    <div className={`flex flex-col items-center mx-1 ${className}`}>
        <div className="bg-green-600 w-12 h-12 rounded-full"></div>
        <div className="bg-stone-700 w-4 h-8"></div>
    </div>
);
