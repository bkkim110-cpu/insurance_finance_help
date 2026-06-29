'use client';

import React, { useState } from 'react';

export default function CareCartApp() {
  // Navigation tabs: 'login' | 'home' | 'doctor' | 'insurance' | 'downloads' | 'components'
  const [activeTab, setActiveTab] = useState<'login' | 'home' | 'doctor' | 'insurance' | 'downloads' | 'components'>('home');
  const [searchFilter, setSearchFilter] = useState<'procedures' | 'hospitals' | 'doctors'>('procedures');

  // Helper component for the active tab content
  const renderContent = () => {
    switch (activeTab) {
      case 'login':
        return (
          <div className="flex items-center justify-center min-h-[calc(100vh-120px)] bg-slate-50">
            <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center space-y-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-emerald-700 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-md">
                  C
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">CareCart</h3>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Professional Serenity in Healthcare</p>
              </div>

              <div className="text-left space-y-2">
                <h4 className="text-xl font-bold text-slate-900">Welcome back</h4>
                <p className="text-xs text-slate-400">Manage your family's health costs securely.</p>
              </div>

              <form className="space-y-4 text-left" onSubmit={(e) => { e.preventDefault(); setActiveTab('home'); }}>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 transition"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
                    <a href="#" className="text-xs font-bold text-emerald-700 hover:underline">Forgot?</a>
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 transition"
                  />
                </div>

                <button type="submit" className="w-full bg-emerald-800 text-white font-bold py-3.5 rounded-xl hover:bg-emerald-900 transition flex items-center justify-center gap-2 text-sm shadow-md mt-6">
                  Sign In <span className="text-base">→</span>
                </button>
              </form>

              <div className="relative flex py-2 items-center text-xs text-slate-400 uppercase font-bold tracking-widest">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-4">or</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <button className="w-full border-2 border-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition flex items-center justify-center gap-3 text-sm">
                <span>🆔</span> Continue with FaceID / TouchID
              </button>

              <div className="text-xs text-slate-500 pt-4">
                Don't have an account? <a href="#" className="text-emerald-700 font-bold hover:underline">Sign Up</a>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-center gap-6 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                <span>🛡️ HIPAA Compliant</span>
                <span>🔒 256-bit Encryption</span>
              </div>
            </div>
          </div>
        );

      case 'home':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Good morning!</h2>
              <p className="text-slate-500 text-sm mt-1">Here is your health spending and care summary for today.</p>
            </div>

            <div className="flex gap-2 max-w-2xl">
              <div className="relative flex-1">
                <span className="absolute left-3 top-3.5 text-slate-400">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search hospitals, doctors, or procedures..." 
                  className="w-full pl-9 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 transition"
                />
              </div>
              <button className="bg-emerald-800 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-emerald-900 shadow-sm transition">
                Search
              </button>
            </div>

            <div className="bg-amber-800 text-white p-6 rounded-2xl shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-2 max-w-xl">
                <span className="bg-amber-700 text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded-md">
                  🏷️ Local Offer
                </span>
                <h3 className="font-extrabold text-2xl">Save with Promo Codes</h3>
                <p className="text-sm text-amber-100 opacity-90 leading-relaxed">
                  Get a 15% discount at City Urgent Care on your next visit with code <span className="font-mono font-bold bg-amber-700 px-1.5 py-0.5 rounded text-white">HEALTH15</span>.
                </p>
              </div>
              <span className="text-4xl opacity-20 hidden md:block select-none">💼</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button onClick={() => setActiveTab('doctor')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-3 hover:border-emerald-700 transition group">
                <span className="text-3xl p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-50 transition">🏥</span>
                <span className="text-sm font-bold text-slate-800">Find Hospital</span>
              </button>
              <button onClick={() => setActiveTab('doctor')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-3 hover:border-emerald-700 transition group">
                <span className="text-3xl p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-50 transition">🧑‍⚕️</span>
                <span className="text-sm font-bold text-slate-800">Find Doctor</span>
              </button>
              <button onClick={() => setActiveTab('insurance')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-3 hover:border-emerald-700 transition group">
                <span className="text-3xl p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-50 transition">🛡️</span>
                <span className="text-sm font-bold text-slate-800">Insurance Hub</span>
              </button>
              <button onClick={() => setActiveTab('downloads')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-3 hover:border-emerald-700 transition group">
                <span className="text-3xl p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-50 transition">📁</span>
                <span className="text-sm font-bold text-slate-800">Downloads Hub</span>
              </button>
            </div>
          </div>
        );

      case 'doctor':
        return (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Find a Doctor</h2>
              <p className="text-slate-500 text-sm mt-1">Locate primary providers or special care facilities inside your plan network.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex gap-2 border-b border-slate-100 pb-3">
                <button 
                  onClick={() => setSearchFilter('procedures')}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition ${searchFilter === 'procedures' ? 'bg-emerald-800 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  Procedures
                </button>
                <button 
                  onClick={() => setSearchFilter('hospitals')}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition ${searchFilter === 'hospitals' ? 'bg-emerald-800 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  Hospitals
                </button>
                <button 
                  onClick={() => setSearchFilter('doctors')}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition ${searchFilter === 'doctors' ? 'bg-emerald-800 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  Doctors
                </button>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter specialty or doctor name..." 
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
                <button className="bg-emerald-800 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-emerald-900 transition">
                  Search
                </button>
              </div>
            </div>

            <div className="bg-sky-50 border border-sky-100 p-6 rounded-2xl space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Not sure who to see?</h3>
                <p className="text-sm text-slate-600 mt-1">Browse by specialty or use our AI-powered symptoms checker to find the most compatible match for your family's needs.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2 hover:shadow-sm transition cursor-pointer">
                  <span className="text-xl">👶</span>
                  <p className="text-xs font-bold text-slate-800">Pediatrics</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2 hover:shadow-sm transition cursor-pointer">
                  <span className="text-xl">❤️</span>
                  <p className="text-xs font-bold text-slate-800">Cardiology</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2 hover:shadow-sm transition cursor-pointer">
                  <span className="text-xl">🧠</span>
                  <p className="text-xs font-bold text-slate-800">Therapy</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2 hover:shadow-sm transition cursor-pointer">
                  <span className="text-xl">👓</span>
                  <p className="text-xs font-bold text-slate-800">Optometry</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'insurance':
        return (
          <div className="space-y-6 max-w-5xl">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Insurance Hub</h2>
              <p className="text-slate-500 text-sm mt-1">Manage your active tier coverage and explore highly optimized alternatives.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-r from-teal-800 to-emerald-950 text-white p-6 rounded-2xl shadow-md space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase tracking-widest bg-emerald-700/50 px-2.5 py-1 rounded-md">
                      🛡️ Primary Plan
                    </span>
                    <span className="text-xs bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full">Active</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-300 font-bold tracking-wider uppercase">Primary Provider</p>
                    <h3 className="text-2xl font-black tracking-tight text-white">BlueShield Premier PPO</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-emerald-800/40">
                    <div>
                      <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Member Name</p>
                      <p className="text-sm font-bold">John Doe</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Member ID</p>
                      <p className="text-sm font-mono font-bold text-emerald-100">ID: 99283-X-771</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 text-base">Compare Popular Plans</h3>
                    <button className="text-xs text-emerald-700 font-bold hover:underline">View All 📋</button>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900">Silver PPO</h4>
                          <span className="text-xs text-amber-500">★ 4.5/5</span>
                        </div>
                        <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
                          <div>Premium: <span className="text-slate-700 font-bold">$340/mo</span></div>
                          <div>Deductible: <span className="text-slate-700 font-bold">$1,200</span></div>
                          <div>Copay: <span className="text-slate-700 font-bold">$25/visit</span></div>
                        </div>
                      </div>
                      <button className="w-full sm:w-auto bg-emerald-800 text-white font-bold px-5 py-2 rounded-xl text-xs hover:bg-emerald-900 transition shadow-sm">
                        Select
                      </button>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900">Gold Choice</h4>
                          <span className="text-xs text-amber-500">★ 4.8/5</span>
                        </div>
                        <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
                          <div>Premium: <span className="text-slate-700 font-bold">$410/mo</span></div>
                          <div>Deductible: <span className="text-slate-700 font-bold">$500</span></div>
                          <div>Copay: <span className="text-slate-700 font-bold">$15/visit</span></div>
                        </div>
                      </div>
                      <button className="w-full sm:w-auto bg-emerald-800 text-white font-bold px-5 py-2 rounded-xl text-xs hover:bg-emerald-900 transition shadow-sm">
                        Select
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-sky-50 border border-sky-100 p-5 rounded-2xl shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-900 text-sm">In-Network Finder</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Instantly find doctors and specialists near you that accept your current plan to avoid surprise out-of-pocket costs.</p>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search by name or spec..." 
                      className="w-full pl-3 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none"
                    />
                    <button className="absolute right-2 top-2 text-xs">🎯</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'downloads':
        return (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Downloads Hub</h2>
              <p className="text-slate-500 text-sm mt-1">Access, export, and manage your family's health insurance cards, claim logs, and financial statements.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center group hover:border-emerald-700 transition">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center text-2xl font-bold">💳</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Digital Insurance Card</h4>
                    <p className="text-xs text-slate-400 mt-0.5">PDF • Updated 2 days ago</p>
                  </div>
                </div>
                <button className="p-2.5 bg-slate-50 text-slate-700 hover:bg-emerald-800 hover:text-white rounded-xl transition shadow-sm font-bold text-sm">
                  ⬇️ Download
                </button>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center group hover:border-emerald-700 transition">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center text-2xl font-bold">📊</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">2026 Spending Summary</h4>
                    <p className="text-xs text-slate-400 mt-0.5">XLSX • Real-time tracking ledger</p>
                  </div>
                </div>
                <button className="p-2.5 bg-slate-50 text-slate-700 hover:bg-emerald-800 hover:text-white rounded-xl transition shadow-sm font-bold text-sm">
                  ⬇️ Export
                </button>
              </div>
            </div>
          </div>
        );

      case 'components':
        return (
          <div className="space-y-8 max-w-5xl">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Clinical Clarity Component Library</h2>
              <p className="text-slate-500 text-sm mt-1">Global user interface toolkit, responsive system tokens, and modular code layouts.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 tracking-tight uppercase text-xs text-slate-400">1. Brand Color Tokens</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-3 bg-emerald-800 text-white rounded-xl text-center space-y-1">
                  <p className="text-xs font-bold">Emerald Main</p>
                  <p className="text-[10px] opacity-70 font-mono">#065f46</p>
                </div>
                <div className="p-3 bg-emerald-950 text-white rounded-xl text-center space-y-1">
                  <p className="text-xs font-bold">Emerald Deep</p>
                  <p className="text-[10px] opacity-70 font-mono">#022c22</p>
                </div>
                <div className="p-3 bg-slate-900 text-white rounded-xl text-center space-y-1">
                  <p className="text-xs font-bold">Slate Base</p>
                  <p className="text-[10px] opacity-70 font-mono">#0f172a</p>
                </div>
                <div className="p-3 bg-amber-800 text-white rounded-xl text-center space-y-1">
                  <p className="text-xs font-bold">Amber Accent</p>
                  <p className="text-[10px] opacity-70 font-mono">#92400e</p>
                </div>
                <div className="p-3 bg-sky-50 border border-sky-100 text-sky-900 rounded-xl text-center space-y-1">
                  <p className="text-xs font-bold">Sky Neutral</p>
                  <p className="text-[10px] opacity-70 font-mono">#f0f9ff</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 tracking-tight uppercase text-xs text-slate-400">2. Global Typography Scale</h3>
              <div className="space-y-3 divide-y divide-slate-100">
                <div className="pt-2 flex justify-between items-center first:pt-0">
                  <span className="text-xs font-mono text-slate-400">text-3xl tracking-tight font-black</span>
                  <span className="text-2xl font-black text-slate-900">Good morning! Display Type</span>
                </div>
                <div className="pt-3 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">text-xl font-bold tracking-tight</span>
                  <span className="text-base font-bold text-slate-900">Section Subheadings Standard</span>
                </div>
                <div className="pt-3 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">text-xs font-bold tracking-widest uppercase</span>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Global Meta Tag Context</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 tracking-tight uppercase text-xs text-slate-400">3. Functional Component Elements</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 font-mono">Primary Button Element</p>
                  <button className="w-full bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-emerald-900 transition shadow-sm">
                    Interactive State
                  </button>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 font-mono">Branded Text Input Field</p>
                  <input type="text" placeholder="Sample user input data..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none" disabled/>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 font-mono">Accent Status Token Tag</p>
                  <div className="flex gap-2">
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">Paid Status</span>
                    <span className="text-[9px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">Co-Pay Tag</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900 font-sans">
      
      {/* MAC APPLICATION FIXED NAVIGATION SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between fixed top-0 bottom-0 left-0 z-50 border-r border-slate-800">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-base shadow-sm">
              C
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight text-white tracking-tight">CareCart</h1>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">BetterMindLabs</p>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button 
              onClick={() => setActiveTab('home')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'home' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>📊</span> Home Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('doctor')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'doctor' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>🔍</span> Find a Doctor
            </button>
            <button 
              onClick={() => setActiveTab('insurance')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'insurance' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>🛡️</span> Insurance Hub
            </button>
            <button 
              onClick={() => setActiveTab('downloads')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'downloads' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>📁</span> Downloads Hub
            </button>
            <button 
              onClick={() => setActiveTab('components')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'components' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>🧱</span> Components Hub
            </button>
            <button 
              onClick={() => setActiveTab('login')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition text-left ${activeTab === 'login' ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <span>🔑</span> Login Workspace
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-white">Doe Family</p>
              <p className="text-[10px] text-slate-400 font-medium">Premium Plan</p>
            </div>
          </div>
          <button onClick={() => setActiveTab('login')} className="text-xs text-slate-500 hover:text-rose-400 font-bold transition">
            Logout
          </button>
        </div>
      </aside>

      {/* MAC COMPONENT MAIN PAGE CONTAINER VIEWPORT */}
      <div className="flex-grow pl-64 flex flex-col min-h-screen">
        
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex justify-between items-center sticky top-0 z-40">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Current Display Context: <span className="text-emerald-800 font-black">{activeTab.toUpperCase()} VIEW</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-[11px] text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg font-mono font-bold">
              Macbook Pro Optimized
            </div>
            <button className="text-slate-400 hover:text-slate-600 text-base relative">
              🔔
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="flex-grow p-8 bg-slate-50">
          {renderContent()}
        </div>

      </div>

    </div>
  );
}