import React from 'react';

export const OrnateDivider: React.FC = () => {
  return (
    <div className="relative py-10 bg-[#FFFDFB] overflow-hidden select-none w-full">
      <div className="w-full flex items-center justify-center space-x-3">
        {/* Left Full-Width Line */}
        <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#E17726]/30 via-[#E17726]/60 to-[#E17726]"></div>

        {/* Center Diamond / Star Accent */}
        <div className="flex items-center space-x-2 text-[#E17726] text-sm shrink-0 px-1 sm:px-2">
          <span className="opacity-40 text-xs">◆</span>
          <span className="opacity-70 text-sm">✦</span>
          <div className="w-2.5 h-2.5 bg-[#E17726] rotate-45 transform rounded-[1px] shadow-xs"></div>
          <span className="opacity-70 text-sm">✦</span>
          <span className="opacity-40 text-xs">◆</span>
        </div>

        {/* Right Full-Width Line */}
        <div className="flex-1 h-[1.5px] bg-gradient-to-l from-[#E17726]/30 via-[#E17726]/60 to-[#E17726]"></div>
      </div>
    </div>
  );
};
