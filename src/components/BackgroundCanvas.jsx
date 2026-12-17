import React from 'react';

export default function BackgroundCanvas() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle Architectural Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-[0.032] dark:opacity-[0.055] text-[#1B4332] dark:text-[#74C69D]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft Mellow Sage Top-Right & Bottom-Left Vignettes */}
      <div className="absolute -top-40 right-[-10%] w-[540px] h-[540px] rounded-full bg-[#2D6A4F]/[0.05] dark:bg-[#2D6A4F]/15 blur-[130px]" />
      <div className="absolute -bottom-40 left-[-10%] w-[540px] h-[540px] rounded-full bg-[#1B4332]/[0.05] dark:bg-[#40916C]/10 blur-[140px]" />
    </div>
  );
}
