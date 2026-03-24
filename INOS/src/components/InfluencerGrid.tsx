import { useStore } from '../store/useStore';
import { motion } from 'motion/react';
import { Star, Users, Activity, ExternalLink, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function InfluencerGrid() {
  const { matchedInfluencers, selectedInfluencer, setSelectedInfluencer, isMatching } = useStore();

  if (isMatching) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-80 bg-ink/5 animate-pulse rounded-3xl border border-ink/5"></div>
        ))}
      </div>
    );
  }

  if (matchedInfluencers.length === 0) {
    return null;
  }

  const colors = ['bg-sticky-yellow', 'bg-sticky-blue', 'bg-sticky-pink', 'bg-sticky-green'];
  const rotations = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-hand font-bold text-ink">Top Matches</h2>
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/50">
          <CheckCircle2 size={16} className="text-accent" />
          Analyzed 10,000+ Profiles
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {matchedInfluencers.map((influencer, index) => {
          const isSelected = selectedInfluencer?.id === influencer.id;
          const color = colors[index % colors.length];
          const rotation = rotations[index % rotations.length];

          return (
            <motion.div
              key={influencer.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, rotate: 0, zIndex: 10 }}
              onClick={() => setSelectedInfluencer(influencer)}
              className={cn(
                "relative p-6 rounded-2xl cursor-pointer transition-all duration-300 shadow-[2px_4px_24px_rgba(0,0,0,0.08)] border border-white/20 backdrop-blur-md",
                color,
                !isSelected && rotation,
                isSelected ? "ring-4 ring-ink ring-offset-4 ring-offset-paper scale-105 z-10 rotate-0 shadow-2xl" : "hover:shadow-xl hover:-translate-y-1"
              )}
            >
              {/* Tape effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-ink/10 backdrop-blur-sm rotate-2 shadow-sm"></div>

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img 
                    src={influencer.profileImage} 
                    alt={influencer.name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-ink/10 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-xl text-ink leading-tight">{influencer.name}</h3>
                    <p className="text-ink/60 font-medium text-sm flex items-center gap-1">
                      {influencer.handle}
                      <ExternalLink size={12} />
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between bg-ink/5 p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-ink/70">
                    <Star size={16} className="text-accent fill-accent" />
                    <span className="font-bold uppercase text-xs tracking-wider">Match Score</span>
                  </div>
                  <span className="font-black text-xl text-ink">{influencer.matchScore}%</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-ink/5 p-3 rounded-xl">
                    <div className="flex items-center gap-1 text-ink/60 mb-1">
                      <Users size={14} />
                      <span className="font-bold uppercase text-[10px] tracking-wider">Followers</span>
                    </div>
                    <span className="font-bold text-ink">{(influencer.followers / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="bg-ink/5 p-3 rounded-xl">
                    <div className="flex items-center gap-1 text-ink/60 mb-1">
                      <Activity size={14} />
                      <span className="font-bold uppercase text-[10px] tracking-wider">Engagement</span>
                    </div>
                    <span className="font-bold text-ink">{influencer.engagementRate}%</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-hand text-xl text-ink/80 leading-tight line-clamp-3">
                  "{influencer.reasoning}"
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {influencer.niche.map(n => (
                  <span key={n} className="px-3 py-1 bg-ink/5 text-ink/70 rounded-full text-xs font-bold uppercase tracking-wider">
                    {n}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
