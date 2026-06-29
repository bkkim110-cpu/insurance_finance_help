import React from 'react';
import './globals.css';

export const metadata = {
  title: 'CareCart - BetterMindLabs',
  description: 'Your Personal Medical Shopping Cart',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Removed 'justify-center items-start' so content flows naturally across the screen */}
      <body className="bg-gray-100 min-h-screen flex flex-col text-slate-800">
        
        {/* GLOBAL HEADER: Expanded to full width with a centered container */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm w-full">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">C</div>
              <span className="font-bold text-emerald-800 text-lg tracking-tight">CareCart</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-gray-500 hover:text-gray-700 text-xl relative">
                🔔
                <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-600 rounded-full"></span>
              </button>
              <div className="w-8 h-8 rounded-full bg-blue-200 overflow-hidden border border-emerald-600 flex items-center justify-center font-medium text-xs text-blue-800">
                👤
              </div>
            </div>
          </div>
        </header>

        {/* CORE CONTENT: Centered and constrained to a max dashboard width on desktop */}
        <div className="flex-grow w-full max-w-6xl mx-auto pb-24 md:pb-12">
          {children}
        </div>

        {/* GLOBAL NAVIGATION: Converts from a sticky mobile bottom bar to a clean desktop layout */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2.5 px-6 flex justify-around items-center z-50 shadow-xl md:top-0 md:bottom-auto md:left-auto md:right-24 md:border-t-0 md:shadow-none md:w-auto md:gap-6 md:py-0">
          <button className="flex flex-col md:flex-row items-center gap-0.5 md:gap-1 text-emerald-800">
            <span className="text-lg">🏠</span>
            <span className="text-[10px] md:text-sm font-bold">Home</span>
          </button>
          <button className="flex flex-col md:flex-row items-center gap-0.5 md:gap-1 text-gray-400 hover:text-emerald-800 transition">
            <span className="text-lg">🔍</span>
            <span className="text-[10px] md:text-sm font-medium">Search</span>
          </button>
          <button className="flex flex-col md:flex-row items-center gap-0.5 md:gap-1 text-gray-400 hover:text-emerald-800 transition">
            <span className="text-lg">🛡️</span>
            <span className="text-[10px] md:text-sm font-medium">Insurance</span>
          </button>
          <button className="flex flex-col md:flex-row items-center gap-0.5 md:gap-1 text-gray-400 hover:text-emerald-800 transition">
            <span className="text-lg">👤</span>
            <span className="text-[10px] md:text-sm font-medium">Profile</span>
          </button>
        </nav>

      </body>
    </html>
  );
}