import { useState } from 'react';
import { useStore } from '../store/useStore';
import { geminiService } from '../services/geminiService';
import { Search, Loader2, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export function BrandInput() {
  const { brandInputs, setBrandInputs, setMatchedInfluencers, setIsMatching, isMatching, searchInfluencers, isLoadingInfluencers, influencers } = useStore();
  const [localInputs, setLocalInputs] = useState(brandInputs);

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setBrandInputs(localInputs);
    setIsMatching(true);
    
    try {
      const matches = await geminiService.matchInfluencers(localInputs, influencers);
      setMatchedInfluencers(matches);
    } catch (error) {
      console.error("Match failed", error);
    } finally {
      setIsMatching(false);
    }
  };

  const handleSearchReal = async () => {
    const query = localInputs.niche || localInputs.brandName || 'lifestyle';
    await searchInfluencers(query);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 relative overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px)',
        backgroundSize: '100% 28px'
      }}
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent via-sticky-yellow to-sticky-blue"></div>
      
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h2 className="text-4xl font-hand font-bold text-slate-900 mb-2">Campaign Brief</h2>
          <p className="text-slate-600 font-medium">Define your brand and let AI find your perfect match.</p>
        </div>
        <button 
          type="button"
          onClick={handleSearchReal}
          disabled={isLoadingInfluencers}
          className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-slate-200 transition-colors disabled:opacity-50"
          title="Fetch real influencers from YouTube and Instagram APIs (requires API keys in .env)"
        >
          {isLoadingInfluencers ? <Loader2 size={16} className="animate-spin" /> : <Globe size={16} />}
          {isLoadingInfluencers ? 'Fetching...' : 'Fetch Real Data'}
        </button>
      </div>

      <form onSubmit={handleMatch} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Brand Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g., EcoGlow Skincare"
              className="w-full bg-transparent border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium placeholder:text-slate-400 text-slate-900"
              value={localInputs.brandName}
              onChange={(e) => setLocalInputs({ ...localInputs, brandName: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Niche / Industry</label>
            <input 
              type="text" 
              required
              placeholder="e.g., Sustainable Beauty"
              className="w-full bg-transparent border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium placeholder:text-slate-400 text-slate-900"
              value={localInputs.niche}
              onChange={(e) => setLocalInputs({ ...localInputs, niche: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Target Audience</label>
            <input 
              type="text" 
              required
              placeholder="e.g., Gen Z, eco-conscious, US"
              className="w-full bg-transparent border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium placeholder:text-slate-400 text-slate-900"
              value={localInputs.audience}
              onChange={(e) => setLocalInputs({ ...localInputs, audience: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Campaign Goal</label>
            <input 
              type="text" 
              required
              placeholder="e.g., Drive sales for new serum"
              className="w-full bg-transparent border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all font-medium placeholder:text-slate-400 text-slate-900"
              value={localInputs.campaignGoal}
              onChange={(e) => setLocalInputs({ ...localInputs, campaignGoal: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider flex justify-between">
            <span>Budget</span>
            <span className="text-accent">₹{localInputs.budget.toLocaleString('en-IN')}</span>
          </label>
          <input 
            type="range" 
            min="10000" 
            max="1000000" 
            step="10000"
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent"
            value={localInputs.budget}
            onChange={(e) => setLocalInputs({ ...localInputs, budget: parseInt(e.target.value) })}
          />
        </div>

        <button 
          type="submit" 
          disabled={isMatching}
          className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-800 hover:-translate-y-1 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed group"
        >
          {isMatching ? (
            <>
              <Loader2 className="animate-spin" />
              Analyzing Database...
            </>
          ) : (
            <>
              <Search className="group-hover:scale-110 transition-transform" />
              Find Perfect Matches
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
