import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

// Premium vector agricultural & data icons
import { 
  Tractor, 
  CloudSun, 
  Wheat, 
  Bot, 
  Bug, 
  CheckCircle2, 
  Sparkles,
  TrendingUp,
  Activity
} from "lucide-react";

function Dashboard() {
  const [user, setUser] = useState({ name: "Farmer" });

  useEffect(() => {
    // Optional check to dynamically display the active user's name
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <div className="bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 min-h-screen overflow-x-hidden text-white select-none">
      
      {/* Background Lighting Glow Highlights */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-72 w-[40vw] h-[40vw] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Sidebar Component Navigation */}
      <Sidebar />

      {/* Main Content Dashboard Frame */}
      <div className="lg:ml-72 pt-24 lg:pt-6 min-h-screen p-4 md:p-6 overflow-x-hidden">
        
        {/* Main Premium Glass Container */}
        <div className="backdrop-blur-2xl bg-white/[0.04] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] rounded-[40px] p-6 md:p-8 animate-in fade-in duration-700 ease-out">
          
          {/* Header Banner Area */}
          <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in slide-in-from-top-4 duration-500 delay-100 ease-out">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400">
                  <Tractor className="w-8 h-8 animate-[pulse_3s_infinite]" />
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                  Farmer Dashboard
                </h1>
              </div>
              <p className="text-green-200/60 text-sm sm:text-base font-medium">
                Welcome back to Farm2Feature AI Agriculture Platform
              </p>
            </div>
            
            {/* Quick Status Pill */}
            <div className="self-start md:self-center flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-green-200">System Connected</span>
            </div>
          </div>

          {/* Grid Panel 1: Overview Statistics Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            
            {/* Weather Metric */}
            <div className="bg-gradient-to-br from-blue-600/40 to-blue-500/10 border border-blue-500/20 p-5 rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-300">
                  <CloudSun className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest bg-blue-500/20 text-blue-200 px-2.5 py-1 rounded-full border border-blue-500/30">
                  Live
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Weather</h2>
              <p className="text-blue-200/60 text-xs font-medium leading-relaxed">
                Real-time synchronized climate forecasts tailored for crops.
              </p>
            </div>

            {/* Crop Prices Metric */}
            <div className="bg-gradient-to-br from-emerald-600/40 to-emerald-500/10 border border-emerald-500/20 p-5 rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-emerald-500/20 rounded-2xl text-emerald-300">
                  <Wheat className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-200 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  Market
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Crop Prices</h2>
              <p className="text-emerald-200/60 text-xs font-medium leading-relaxed">
                Aggregated national mandi valuation trends across regional centers.
              </p>
            </div>

            {/* AI Core Metric */}
            <div className="bg-gradient-to-br from-purple-600/40 to-purple-500/10 border border-purple-500/20 p-5 rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-500/20 rounded-2xl text-purple-300">
                  <Bot className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest bg-purple-500/20 text-purple-200 px-2.5 py-1 rounded-full border border-purple-500/30">
                  AI Engine
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">AI Features</h2>
              <p className="text-purple-200/60 text-xs font-medium leading-relaxed">
                Automated agronomic recommendations powered by predictive logic.
              </p>
            </div>

            {/* Disease Detection Metric */}
            <div className="bg-gradient-to-br from-red-600/40 to-red-500/10 border border-red-500/20 p-5 rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-250">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-500/20 rounded-2xl text-red-300">
                  <Bug className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest bg-red-500/20 text-red-200 px-2.5 py-1 rounded-full border border-red-500/30">
                  Scan
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Disease</h2>
              <p className="text-red-200/60 text-xs font-medium leading-relaxed">
                Visual analysis tools scanning for crop pathogens and blight risks.
              </p>
            </div>

          </div>

          {/* Grid Panel 2: Expanded Functional Segment Explanations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 ease-out">
            
            {/* Detailed Weather Card */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-[32px] shadow-xl hover:border-white/10 transition-colors">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                  <CloudSun className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Weather Forecast
                  </h2>
                  <p className="text-green-200/50 text-xs font-medium">
                    Localized metropolitan and village insights
                  </p>
                </div>
              </div>
              
              {/* Checklist Elements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-green-100/80 font-medium">
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Ambient Temperature</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Precipitation Probabilities</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Relative Humidity Index</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Anemometer Wind Speed</span>
                </div>
              </div>
            </div>

            {/* Detailed Market Price Card */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-[32px] shadow-xl hover:border-white/10 transition-colors">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg">
                  <Wheat className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Market Intelligence
                  </h2>
                  <p className="text-green-200/50 text-xs font-medium">
                    Live production values from spot market trading
                  </p>
                </div>
              </div>
              
              {/* Checklist Elements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-green-100/80 font-medium">
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>National Mandi Ledger</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Historical Trend Curves</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Granular Search Filters</span>
                </div>
                <div className="flex items-center gap-2.5 bg-black/10 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>District Market Valuations</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Interactive Core Promotional Feature Banner */}
          <div className="bg-gradient-to-r from-emerald-800 via-green-800 to-amber-900 border border-white/10 rounded-[32px] p-6 md:p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 ease-out">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-amber-400 animate-spin-slow" />
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                    Smart Farming Assisted By AI
                  </h2>
                </div>
                <p className="text-green-100/70 text-sm md:text-base max-w-2xl font-medium leading-relaxed">
                  Equipping modern agricultural operations with real-time analytics, machine-learning crop diagnostic systems, and precise pricing updates.
                </p>
              </div>
              <button className="bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-green-950 font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-xl transition-all duration-300 active:scale-[0.98] whitespace-nowrap flex items-center gap-2 self-stretch lg:self-auto justify-center">
                <TrendingUp className="w-4 h-4" />
                <span>Explore Core Features</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;