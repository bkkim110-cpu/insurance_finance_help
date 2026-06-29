import React from 'react';

export default function Home() {
  const handleAskGroq = async () => {
  const response = await fetch('/api/groq', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: [
        { role: 'system', content: 'You are a concise assistant.' },
        { role: 'user', content: 'Why is the sky blue?' }
      ],
      // Optional: specify a different model override if needed
      model: 'llama-3.3-70b-versatile' 
    }),
  });

  const data = await response.json();
  console.log(data.content); // Your generated response text
};
  return (
    <main className="p-4 space-y-5 relative min-h-full">
      
      {/* Welcome Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Good morning!</h2>
        <p className="text-sm text-gray-500 mt-1">Here is your health spending and care summary for today.</p>
      </div>

      {/* Internal Page Search Layout */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
          <input 
            type="text" 
            placeholder="Search hospitals, doctors, or copays..." 
            className="w-full pl-9 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
        </div>
        <button className="bg-emerald-800 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-emerald-900 transition">
          Search
        </button>
      </div>

      {/* Spending Insight Widget */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">Spending Insight</h3>
            <p className="text-xs text-gray-400">Annual Deductible Status</p>
          </div>
          <span className="text-emerald-700 text-xl">📊</span>
        </div>
        
        <div className="flex items-center justify-between py-2">
          {/* Circular Progress Gauge */}
          <div className="w-24 h-24 rounded-full border-8 border-gray-100 border-t-emerald-600 flex flex-col items-center justify-center transform -rotate-45">
            <span className="font-bold text-lg text-slate-800 rotate-45">0%</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider rotate-45">Met</span>
          </div>
          
          {/* Financial Metrics */}
          <div className="space-y-3 flex-1 pl-6">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Met To Date</p>
              <p className="text-xl font-extrabold text-emerald-800">$0.00</p>
            </div>
            <div className="border-t border-gray-100 pt-2">
              <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Remaining</p>
              <p className="text-base font-bold text-slate-700">$0.00</p>
            </div>
          </div>
        </div>

        <button className="w-full py-2.5 border border-emerald-800 text-emerald-800 font-semibold rounded-xl text-sm hover:bg-emerald-50 transition">
          View detailed breakdown
        </button>
      </div>

      {/* Local Offer Banner */}
      <div className="bg-amber-800 text-white p-5 rounded-2xl shadow-sm relative overflow-hidden">
        <span className="bg-amber-700 text-[10px] uppercase font-extrabold tracking-wider px-2 py-1 rounded-md">
          🏷️ Local Offer
        </span>
        <h3 className="font-bold text-xl mt-3">Save with Promo Codes</h3>
        <p className="text-xs text-amber-100 mt-1 leading-relaxed max-w-[85%]">
          Get a 15% discount at City Urgent Care on your next visit with code <span className="font-bold underline decoration-amber-300">HEALTH15</span>.
        </p>
        <span className="absolute right-4 bottom-4 text-3xl opacity-20">💼</span>
      </div>

      {/* 2x2 Feature Portal Grid */}
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center gap-2 hover:bg-gray-50 transition group">
          <span className="text-2xl p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition">🏥</span>
          <span className="text-xs font-semibold text-slate-700">Find Hospital</span>
        </button>
        <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center gap-2 hover:bg-gray-50 transition group">
          <span className="text-2xl p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition">🧑‍⚕️</span>
          <span className="text-xs font-semibold text-slate-700">Find Doctor</span>
        </button>
        <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center gap-2 hover:bg-gray-50 transition group">
          <span className="text-2xl p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition">🛡️</span>
          <span className="text-xs font-semibold text-slate-700">Insurance Hub</span>
        </button>
        <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center gap-2 hover:bg-gray-50 transition group">
          <span className="text-2xl p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition">💳</span>
          <span className="text-xs font-semibold text-slate-700">Savings Wallet</span>
        </button>
      </div>

      {/* Recent Activity Feed */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Recent Activity</h3>
          <button className="text-xs text-gray-400 font-medium hover:text-emerald-800">See all</button>
        </div>

        <div className="space-y-2">
          {/* Log Item 1 */}
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center text-lg">🩺</div>
              <div>
                <p className="text-xs font-bold text-slate-800">Dr. Sarah Miller - General Checkup</p>
                <p className="text-[10px] text-gray-400">Yesterday at 10:30 AM • Primary Member</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-700">-$120.00</p>
              <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Paid</span>
            </div>
          </div>

          {/* Log Item 2 */}
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center text-lg">💊</div>
              <div>
                <p className="text-xs font-bold text-slate-800">Pharmacy - Prescription Refill</p>
                <p className="text-[10px] text-gray-400">Oct 24, 2023 • Dependent</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-700">-$45.20</p>
              <span className="text-[9px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Co-Pay</span>
            </div>
          </div>

          {/* Log Item 3 */}
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-50 text-amber-700 rounded-lg flex items-center justify-center text-lg">🚨</div>
              <div>
                <p className="text-xs font-bold text-slate-800">City Urgent Care Visit</p>
                <p className="text-[10px] text-gray-400">Oct 21, 2023 • Dependent</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-amber-700">Pending</p>
              <span className="text-[9px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Processing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Coverage Info Summary */}
      <div className="bg-emerald-900 text-white p-4 rounded-2xl flex justify-between items-center shadow-md">
        <div>
          <p className="text-[9px] font-bold tracking-wider uppercase text-emerald-300">Active Insurance</p>
          <h4 className="font-extrabold text-base mt-0.5">BlueShield Premier PPO</h4>
          <p className="text-[10px] text-emerald-100 mt-1 opacity-80">ID: 99283-X-771 • Group: PLAN-04</p>
        </div>
        <button className="bg-white text-emerald-900 font-bold text-xs px-3 py-2 rounded-xl shadow-sm hover:bg-emerald-50 transition whitespace-nowrap">
          Show Digital ID Card
        </button>
      </div>

      {/* Sticky Quick Addition Action Button (+ Button) */}
      <button className="absolute bottom-4 right-4 w-12 h-12 bg-emerald-800 text-white text-2xl font-bold rounded-full shadow-lg hover:bg-emerald-900 transition flex items-center justify-center z-40">
        +
      </button>

    </main>
  );
}