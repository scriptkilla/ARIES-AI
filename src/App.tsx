/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Terminal, Bot, Gamepad2, Image as ImageIcon, Film, LayoutGrid } from "lucide-react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import AppGenerator from "./components/Features/AppGenerator";
import AgentCreator from "./components/Features/AgentCreator";
import GameStudio from "./components/Features/GameStudio";
import ImageCreator from "./components/Features/ImageCreator";
import MovieMaker from "./components/Features/MovieMaker";
import Dashboard from "./components/Dashboard";
import { cn } from "./lib/utils";

const NAV_ITEMS = [
  { path: "/", icon: <LayoutGrid className="w-5 h-5" />, label: "Dashboard" },
  { path: "/apps", icon: <Terminal className="w-5 h-5" />, label: "Apps" },
  { path: "/agents", icon: <Bot className="w-5 h-5" />, label: "Agents" },
  { path: "/games", icon: <Gamepad2 className="w-5 h-5" />, label: "Games" },
  { path: "/images", icon: <ImageIcon className="w-5 h-5" />, label: "Images" },
  { path: "/movies", icon: <Film className="w-5 h-5" />, label: "Movies" },
];

export default function App() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Rail */}
      <aside className="w-20 hidden md:flex flex-col items-center py-8 gap-10 border-r border-white/5 sticky top-0 h-screen shrink-0 bg-black/20 backdrop-blur-sm">
        <NavLink to="/" className="w-10 h-10 rounded-full bg-linear-to-tr from-orange-600 to-amber-400 flex items-center justify-center font-bold text-black text-xs shadow-lg shadow-orange-500/20 hover:scale-110 transition-transform">
          AR
        </NavLink>
        
        <nav className="flex flex-col gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "p-3 rounded-2xl transition-all duration-300 relative group",
                isActive 
                  ? "bg-aries-orange/10 text-aries-orange border border-aries-orange/20" 
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent"
              )}
            >
              {item.icon}
              <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-[10px] uppercase tracking-widest font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-white/10">
                {item.label}
              </div>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto opacity-20 text-[9px] uppercase vertical-rl rotate-180 tracking-[0.2em] font-mono">
          v2.0.4 r-12
        </div>
      </aside>

      <div className="flex-1 flex flex-col p-6 md:p-10 max-w-7xl mx-auto w-full">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end pb-4 border-b border-white/5 mb-12 gap-4">
          <motion.div
            key={location.pathname}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="aries-title text-4xl md:text-5xl flex items-center gap-3">
              Aries
              <span className="text-[10px] md:text-xs font-sans not-italic font-normal tracking-[0.4em] opacity-40 ml-2 uppercase">
                {location.pathname === "/" ? "Intelligence" : location.pathname.replace("/", "")}
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-2 font-medium">Synthesizing logic and creativity into tangible assets.</p>
          </motion.div>
          
          <div className="flex gap-6 items-center">
            <div className="text-right hidden sm:block">
              <div className="label-caps mb-0 text-[9px]">Memory Allocation</div>
              <div className="text-xs font-mono font-bold tracking-tight">8.2 GFLOPS / SEC</div>
            </div>
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-black ring-1 ring-white/10 shrink-0"></div>
              <div className="w-7 h-7 rounded-full bg-slate-700 border border-black ring-1 ring-white/10 shrink-0"></div>
              <div className="w-7 h-7 rounded-full bg-aries-orange border border-black ring-1 ring-white/10 shrink-0"></div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/apps" element={
              <AppGenerator icon={<Terminal className="w-4 h-4 text-aries-orange" />} />
            } />
            <Route path="/agents" element={
              <AgentCreator icon={<Bot className="w-4 h-4 text-aries-orange" />} />
            } />
            <Route path="/games" element={
              <GameStudio icon={<Gamepad2 className="w-4 h-4 text-aries-orange" />} />
            } />
            <Route path="/images" element={
              <ImageCreator icon={<ImageIcon className="w-4 h-4 text-aries-orange" />} />
            } />
            <Route path="/movies" element={
              <MovieMaker icon={<Film className="w-4 h-4 text-aries-orange" />} />
            } />
          </Routes>
        </main>

        <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 uppercase tracking-widest font-semibold">
          <p>© 2026 Aries AI Systems Inc.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-aries-orange transition-colors">Documentation</a>
            <a href="#" className="hover:text-aries-orange transition-colors">Protocol</a>
            <a href="#" className="hover:text-aries-orange transition-colors">Terminal</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

