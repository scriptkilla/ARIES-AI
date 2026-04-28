import { useState, ReactNode } from "react";
import FeatureCard from "./FeatureCard";
import { ai, MODELS } from "../../lib/gemini";
import { Loader2, Wand2, Download, Image as ImageIcon } from "lucide-react";

export default function ImageCreator({ icon }: { icon: ReactNode }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: MODELS.image,
        contents: [{ parts: [{ text: `A professional, high-quality artwork of: ${prompt}. Digital art style, cinematic lighting, ultra-detailed.` }] }],
      });

      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            setImage(`data:image/png;base64,${base64EncodeString}`);
            break;
          }
        }
      }
    } catch (err) {
      console.error(err);
      setImage(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureCard title="Image Creator" icon={icon}>
      <div className="flex flex-col gap-1">
        <label className="label-caps">Spectral Prompt</label>
        <input 
          className="aries-input" 
          placeholder="e.g., A monolith in a sea of stars..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && generate()}
        />
      </div>
      <button 
        className="aries-button flex items-center justify-center gap-2"
        onClick={generate}
        disabled={loading}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Wand2 className="w-4 h-4 text-black" />}
        {loading ? "Synthesizing..." : "Materialize Asset"}
      </button>

      <div className="mt-4 flex-1 flex flex-col items-center justify-center min-h-[300px] border border-white/5 bg-black/40 rounded-2xl overflow-hidden relative group">
        {loading && (
          <div className="absolute inset-0 bg-aries-dark/60 backdrop-blur-md z-10 flex flex-col items-center justify-center gap-4 text-aries-orange">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] animate-pulse">Processing Visuals...</p>
          </div>
        )}
        
        {image ? (
          <>
            <img 
              src={image} 
              alt="Generated Result" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
              <a 
                href={image} 
                download="aries-asset.png"
                className="p-2 bg-black/90 backdrop-blur-md rounded-full text-white hover:text-aries-orange transition-colors shadow-2xl border border-white/5 flex items-center gap-2 px-4 ring-1 ring-white/10"
              >
                <Download className="w-3 h-3" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Archive</span>
              </a>
            </div>
          </>
        ) : (
          <div className="text-slate-700 text-center space-y-2 px-6">
            <ImageIcon className="w-10 h-10 mx-auto opacity-10 mb-4" />
            <p className="text-[10px] font-mono tracking-widest uppercase opacity-40 italic">Conceptual void</p>
          </div>
        )}
      </div>
    </FeatureCard>
  );
}
