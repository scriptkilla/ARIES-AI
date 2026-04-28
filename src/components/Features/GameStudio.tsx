import { useState, ReactNode } from "react";
import FeatureCard from "./FeatureCard";
import { ai, MODELS } from "../../lib/gemini";
import { Loader2, Rocket, Swords, BrainCircuit } from "lucide-react";
import { cn } from "../../lib/utils";

const GAME_TEMPLATES = [
  { id: "action", label: "Action / Runner", icon: <Rocket className="w-4 h-4" /> },
  { id: "rpg", label: "Turn-based Battle", icon: <Swords className="w-4 h-4" /> },
  { id: "puzzle", label: "Logic Puzzle", icon: <BrainCircuit className="w-4 h-4" /> },
];

export default function GameStudio({ icon }: { icon: ReactNode }) {
  const [selectedType, setSelectedType] = useState("action");
  const [loading, setLoading] = useState(false);
  const [gameCode, setGameCode] = useState<string | null>(null);

  const spawnGame = async () => {
    setLoading(true);
    try {
      const resp = await ai.models.generateContent({
        model: MODELS.text,
        contents: [
          {
            text: `Create a simple, fun ${selectedType} game using a single HTML file with Canvas and JavaScript.
            Design it with a neon-aries space theme. Include high scores and sound effects logic (placeholder).
            Make sure it fits in a 500x500 area. Only return the code.`
          }
        ]
      });
      setGameCode(resp.text || "");
    } catch (err) {
      console.error(err);
      setGameCode("Error: Universe collapsed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureCard title="Game Studio" icon={icon}>
      <label className="label-caps">Engine Selection</label>
      <div className="grid grid-cols-1 gap-2">
        {GAME_TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedType(t.id)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
              selectedType === t.id 
                ? "bg-aries-orange/10 border-aries-orange/30 text-white" 
                : "bg-white/5 border-white/5 text-slate-500 hover:border-white/10"
            )}
          >
            {t.icon}
            <span className="font-semibold text-xs uppercase tracking-wider">{t.label}</span>
          </button>
        ))}
      </div>

      <button 
        className="aries-button mt-4 flex items-center justify-center gap-2"
        onClick={spawnGame}
        disabled={loading}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : "Deploy Game Core"}
      </button>

      {gameCode && (
        <div className="mt-6 flex-1 flex flex-col gap-2">
          <label className="label-caps italic">Interactive Sandbox</label>
          <div className="flex-1 bg-black rounded-xl overflow-hidden min-h-[300px] ring-1 ring-white/5 shadow-2xl">
            <iframe 
              srcDoc={gameCode}
              className="w-full h-full border-none"
              title="Game Preview"
            />
          </div>
        </div>
      )}
    </FeatureCard>
  );
}
