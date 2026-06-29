import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* Navigation Bar */}
      <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">BetterMindLabs Insurance</h1>
        </div>
        <nav className="flex items-center gap-5">
          <button className="text-gray-600 hover:text-blue-600 font-medium transition">How it Works</button>
          <button className="text-gray-600 hover:text-blue-600 font-medium transition">Login</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-sm">
            Launch App
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto mt-16 px-4 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-6xl">
          Your Personal <span className="text-blue-600">Medical Shopping Cart</span>
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Don't guess your healthcare costs. Find out which urgent care clinics are covered by your insurance and compare your exact copays before you leave the house.
        </p>

        {/* Quick Search Interactive Box Placeholder */}
        <div className="mt-10 max-w-xl mx-auto bg-white p-4 rounded-xl shadow-md border border-gray-100 flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Enter your insurance (e.g., Aetna, Blue Cross)..." 
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition whitespace-nowrap">
            Compare Copays
          </button>
        </div>

        {/* Features Grid */}
        <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-blue-600 text-3xl mb-3">🏥</div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Urgent Care Optimizer</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              In an emergency, every dollar counts. Input your location to instantly see which nearby clinics accept your plan and offer the lowest copay.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-blue-600 text-3xl mb-3">🛒</div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Smart Care Cart</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Add procedures, checkups, or regular prescriptions to your cart to forecast your total out-of-pocket medical expenses seamlessly.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-blue-600 text-3xl mb-3">🛡️</div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Coverage Safeguard</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Avoid surprise out-of-network bills. Our system cross-references your exact insurance policy details to keep you protected.
            </p>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        <p>© 2026 BetterMindLabs Cohort Project. Saving families money, one checkup at a time.</p>
      </footer>

    </div>
  );
}