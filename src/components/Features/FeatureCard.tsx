import { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface FeatureCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function FeatureCard({ title, icon, children, className }: FeatureCardProps) {
  return (
    <div className={cn("card-glass p-6 h-full flex flex-col group transition-all duration-300", className)}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="label-caps mb-1">Synergistic Matrix</div>
          <h2 className="text-xl font-semibold text-slate-100 group-hover:text-aries-orange transition-colors duration-300 capitalize">
            {title}
          </h2>
        </div>
        <div className="p-2 bg-white/5 rounded-lg border border-white/5 group-hover:border-aries-orange/30 group-hover:bg-aries-orange/5 transition-all duration-500">
          {icon}
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-5">
        {children}
      </div>
    </div>
  );
}
