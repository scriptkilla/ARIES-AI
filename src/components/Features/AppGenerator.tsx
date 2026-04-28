import { useState, ReactNode } from "react";
import FeatureCard from "./FeatureCard";
import { ai, MODELS } from "../../lib/gemini";
import { Loader2, Play } from "lucide-react";

export default function AppGenerator({ icon }: { icon: ReactNode }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const resp = await ai.models.generateContent({
        model: MODELS.text,
        contents: [
          {
            text: `Generate a single HTML file that includes CSS and JavaScript for a mini web app based on the following prompt: "${prompt}". 
            Constraints:
            - Use a modern, dark-themed design matching a "purple/neon" aesthetic.
            - Keep it self-contained in one <html> block.
            - Do not use external libraries unless they are from a CDN (like Tailwind).
            - Only return the code, no markdown wrappers.`
          }
        ]
      });
      setResult(resp.text || "");
    } catch (err) {
      console.error(err);
      setResult("Failed to generate app. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureCard title="App Generator" icon={icon}>
      <div className="flex flex-col gap-1">
        <label className="label-caps">Functional Schema</label>
        <textarea
          className="aries-input min-h-[100px] resize-none"
          placeholder="e.g., a stylish pomodoro timer with sound notifications"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
      <button 
        className="aries-button flex items-center justify-center gap-2 mt-2"
        onClick={generate}
        disabled={loading}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Play className="w-4 h-4 fill-current text-black" />}
        {loading ? "Compiling..." : "Synthesize App"}
      </button>

      {result && (
        <div className="mt-4 flex-1 flex flex-col gap-2">
          <label className="label-caps">Real-time Instance</label>
          <div className="flex-1 bg-white rounded-xl overflow-hidden min-h-[300px] shadow-inner ring-1 ring-white/5">
            <iframe 
              srcDoc={result}
              className="w-full h-full border-none"
              title="App Preview"
            />
          </div>
        </div>
      )}
    </FeatureCard>
  );
}
