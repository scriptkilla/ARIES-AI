import { useState, ReactNode, useRef, useEffect } from "react";
import FeatureCard from "./FeatureCard";
import { ai, MODELS } from "../../lib/gemini";
import { Loader2, Send, User, Bot as BotIcon, RefreshCcw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "../../lib/utils";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AgentCreator({ icon }: { icon: ReactNode }) {
  const [name, setName] = useState("Aries Assistant");
  const [instruction, setInstruction] = useState("You are a helpful, witty, and high-tech AI assistant named Aries. You speak concisely and with a futuristic flair.");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: MODELS.text,
        contents: [
          { role: "user", parts: [{ text: `System Instruction: ${instruction}. Your name is ${name}.` }] },
          ...newMessages.map(m => ({ 
            role: m.role, 
            parts: [{ text: m.content }] 
          }))
        ]
      });

      setMessages([...newMessages, { role: "model", content: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: "model", content: "Error: Connection lost to the matrix." }]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <FeatureCard title="Agent Creator" icon={icon}>
      <div className="space-y-4">
        <div>
          <label className="label-caps">Identity Matrix</label>
          <input 
            className="aries-input" 
            placeholder="Agent Designation"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="label-caps">Core Directives</label>
          <textarea
            className="aries-input min-h-[70px] text-xs resize-none"
            placeholder="Personality and behavioral constraints..."
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 mt-2 min-h-[300px]">
        <div className="flex items-center justify-between">
          <label className="label-caps">Neural Interface</label>
          <button onClick={reset} className="text-slate-600 hover:text-aries-orange p-1 transition-colors">
            <RefreshCcw className="w-3 h-3" />
          </button>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex-1 bg-black/40 rounded-xl border border-white/5 p-4 overflow-y-auto space-y-4 max-h-[600px] font-mono text-[11px]"
        >
          {messages.length === 0 && (
            <div className="text-center text-slate-600 mt-10 space-y-2 opacity-50">
              <BotIcon className="w-8 h-8 mx-auto" />
              <p className="italic">Neural link established. Awaiting input.</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={cn(
              "flex gap-3",
              m.role === "user" ? "flex-row-reverse" : "flex-row"
            )}>
              <div className={cn(
                "rounded-xl px-4 py-2 max-w-[85%] leading-relaxed",
                m.role === "user" ? "bg-aries-orange/10 text-aries-orange border border-aries-orange/10" : "bg-white/5 text-slate-300 border border-white/5"
              )}>
                <div className="prose prose-invert prose-xs">
                  {m.role === "model" && <span className="text-aries-orange mr-2">{'>'}</span>}
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="bg-white/5 rounded-xl px-4 py-2 border border-white/5 inline-flex items-center gap-2">
                <span className="text-aries-orange animate-pulse">_</span>
                <Loader2 className="w-3 h-3 animate-spin text-aries-orange" />
              </div>
            </div>
          )}
        </div>

        <div className="relative group">
          <input 
            className="aries-input pr-12 font-mono" 
            placeholder="Execute thought..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button 
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-aries-orange hover:text-white transition-colors disabled:opacity-50"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </FeatureCard>
  );
}
