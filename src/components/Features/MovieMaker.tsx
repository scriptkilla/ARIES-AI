import { useState, ReactNode } from "react";
import FeatureCard from "./FeatureCard";
import { ai, MODELS } from "../../lib/gemini";
import { Loader2, Clapperboard, Type as TextIcon, Film } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function MovieMaker({ icon }: { icon: ReactNode }) {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState<string | null>(null);

  const writeScript = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    try {
      const resp = await ai.models.generateContent({
        model: MODELS.text,
        contents: [
          {
            text: `Act as a professional Hollywood screenwriter. Write a creative micro-movie script based on the idea: "${idea}".
            Format your response clearly with:
            - TITLE: A catchy title
            - LOGLINE: 1-sentence hook
            - SCENES: 3 core scenes with character descriptions, dialogue tags, and action lines.
            - SHOT LIST: 5 cinematic shot ideas for a director.
            Use Markdown formatting for readability.`
          }
        ]
      });
      setScript(resp.text || "");
    } catch (err) {
      console.error(err);
      setScript("Error: Script burned in production.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureCard title="Micro Movie Maker" icon={icon}>
      <div className="flex flex-col md:flex-row gap-6 h-full">
        <div className="md:w-1/3 space-y-4">
          <div className="flex flex-col gap-1">
            <label className="label-caps">Cinematic Pitch</label>
            <textarea
              className="aries-input min-h-[150px] resize-none text-[13px]"
              placeholder="e.g., A sentient neon sign in futuristic London..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />
          </div>
          <button 
            className="aries-button w-full flex items-center justify-center gap-2"
            onClick={writeScript}
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Clapperboard className="w-4 h-4 text-black" />}
            {loading ? "Drafting..." : "Action!"}
          </button>
        </div>

        <div className="flex-1 bg-black/40 rounded-2xl border border-white/5 p-6 overflow-y-auto max-h-[700px] flex flex-col relative">
          {loading && (
            <div className="absolute inset-0 bg-aries-dark/60 backdrop-blur-md z-10 flex flex-col items-center justify-center gap-4 text-aries-orange">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="font-mono text-[9px] uppercase tracking-[0.4em] animate-pulse">Encoding narrative...</p>
            </div>
          )}
          
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/5">
            <TextIcon className="w-3 h-3 text-slate-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">Screenplay Instance</span>
          </div>

          {script ? (
            <div className="prose prose-invert prose-xs max-w-none prose-headings:text-aries-orange prose-headings:font-serif prose-headings:italic prose-hr:border-white/5 font-mono text-slate-400 leading-relaxed">
              <ReactMarkdown>{script}</ReactMarkdown>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-800 text-center gap-4 opacity-30">
              <Film className="w-12 h-12" />
              <p className="text-[11px] uppercase tracking-widest font-mono">Void awaiting narrative</p>
            </div>
          )}
        </div>
      </div>
    </FeatureCard>
  );
}
