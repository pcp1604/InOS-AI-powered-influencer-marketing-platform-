import { LayoutDashboard, Users, BrainCircuit, TrendingUp, PenTool } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export function Sidebar() {
  const { activeTab, setActiveTab, selectedInfluencer } = useStore();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, disabled: false },
    { id: 'persona', label: 'Persona Analyzer', icon: BrainCircuit, disabled: !selectedInfluencer },
    { id: 'roi', label: 'ROI Predictor', icon: TrendingUp, disabled: !selectedInfluencer },
    { id: 'content', label: 'Content Generator', icon: PenTool, disabled: !selectedInfluencer },
  ];

  return (
    <aside className="w-64 h-screen border-r border-ink/10 p-6 flex flex-col gap-8 sticky top-0 bg-paper/60 backdrop-blur-xl z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full border-[4px] border-accent text-accent flex items-center justify-center font-bold text-sm shadow-sm rotate-3 shrink-0">
          InOS
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">InfluenceOS</h1>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === 'dashboard' && !['persona', 'roi', 'content'].includes(activeTab));
          
          return (
            <button
              key={item.id}
              disabled={item.disabled}
              onClick={() => {
                if (item.id === 'dashboard') {
                  useStore.getState().setSelectedInfluencer(null);
                } else {
                  setActiveTab(item.id as any);
                }
              }}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left font-medium",
                isActive 
                  ? "bg-ink text-paper shadow-md -translate-y-0.5" 
                  : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                item.disabled && "opacity-50 cursor-not-allowed hover:bg-transparent hover:text-ink/70 hover:-translate-y-0"
              )}
            >
              <Icon size={20} className={isActive ? "text-paper" : "text-ink/50"} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-4 bg-sticky-yellow/30 rounded-xl border border-sticky-yellow/50 rotate-1 shadow-sm">
        <p className="font-hand text-xl text-ink/80 leading-tight">
          "The best marketing doesn't feel like marketing."
        </p>
        <p className="text-xs text-ink/50 mt-2 font-medium uppercase tracking-wider">- Tom Fishburne</p>
      </div>
    </aside>
  );
}
