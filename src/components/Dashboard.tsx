import { motion } from "motion/react";
import { Terminal, Bot, Gamepad2, Image as ImageIcon, Film, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

const TOOLS = [
  { 
    name: "Apps", 
    path: "/apps", 
    icon: <Terminal className="w-6 h-6 text-aries-orange" />, 
    desc: "Synthesize full-stack web applications from logic schemas.",
    color: "from-orange-500/20"
  },
  { 
    name: "Agents", 
    path: "/agents", 
    icon: <Bot className="w-6 h-6 text-aries-orange" />, 
    desc: "Construct autonomous neural entities with custom directives.",
    color: "from-blue-500/20"
  },
  { 
    name: "Games", 
    path: "/games", 
    icon: <Gamepad2 className="w-6 h-6 text-aries-orange" />, 
    desc: "Spawn interactive sandbox environments and physics engines.",
    color: "from-emerald-500/20"
  },
  { 
    name: "Images", 
    path: "/images", 
    icon: <ImageIcon className="w-6 h-6 text-aries-orange" />, 
    desc: "Materialize high-fidelity visual assets from conceptual voids.",
    color: "from-purple-500/20"
  },
  { 
    name: "Movies", 
    path: "/movies", 
    icon: <Film className="w-6 h-6 text-aries-orange" />, 
    desc: "Draft cinematic narratives and multi-scene screenplays.",
    color: "from-amber-500/20"
  },
];

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="lg:col-span-3 mb-4">
        <h2 className="label-caps !text-[12px] opacity-60">System Dashboard / Feature Matrix</h2>
      </div>

      {TOOLS.map((tool) => (
        <motion.div key={tool.path} variants={itemVariants}>
          <Link to={tool.path} className="block h-full group">
            <div className={cn(
              "card-glass p-8 h-full flex flex-col gap-6 hover:border-aries-orange/40 transition-all duration-500 relative overflow-hidden",
              "before:absolute before:inset-0 before:bg-linear-to-br before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-700",
              tool.color
            )}>
              <div className="flex justify-between items-start relative z-10">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-aries-orange/30 transition-all group-hover:scale-110 duration-500">
                  {tool.icon}
                </div>
                <div className="w-2 h-2 rounded-full bg-aries-orange animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
              </div>
              
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-2xl font-serif italic text-white group-hover:text-aries-orange transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                  {tool.desc}
                </p>
              </div>

              <div className="mt-auto pt-6 flex justify-between items-center relative z-10 border-t border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">Instance Active</span>
                <span className="text-aries-orange text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Launch ➔</span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
      
      <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-1">
        <div className="card-glass p-8 h-full flex flex-col items-center justify-center text-center opacity-30 border-dashed">
          <LayoutGrid className="w-10 h-10 mb-4 text-slate-600" />
          <p className="text-[10px] uppercase font-mono tracking-widest">Awaiting next expansion</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
