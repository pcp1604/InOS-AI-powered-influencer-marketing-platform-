import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { geminiService } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, TrendingUp, PenTool, Loader2, Copy, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function InsightsPanel() {
  const { selectedInfluencer, brandInputs, activeTab, setActiveTab } = useStore();
  
  const [personaData, setPersonaData] = useState<any>(null);
  const [roiData, setRoiData] = useState<any>(null);
  const [contentData, setContentData] = useState<any>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedInfluencer) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (activeTab === 'persona' && !personaData) {
          const data = await geminiService.analyzePersona(selectedInfluencer, brandInputs);
          setPersonaData(data);
        } else if (activeTab === 'roi' && !roiData) {
          const data = await geminiService.predictROI(selectedInfluencer, brandInputs);
          setRoiData(data);
        } else if (activeTab === 'content' && !contentData) {
          const data = await geminiService.generateContent(selectedInfluencer, brandInputs);
          setContentData(data);
        }
      } catch (error) {
        console.error("Error fetching insights:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedInfluencer, activeTab, brandInputs]);

  // Reset data when influencer changes
  useEffect(() => {
    setPersonaData(null);
    setRoiData(null);
    setContentData(null);
  }, [selectedInfluencer]);

  if (!selectedInfluencer) return null;

  const tabs = [
    { id: 'persona', label: 'Persona', icon: BrainCircuit },
    { id: 'roi', label: 'ROI Predictor', icon: TrendingUp },
    { id: 'content', label: 'Content Gen', icon: PenTool },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-paper/40 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/20 overflow-hidden flex flex-col h-[calc(100vh-4rem)] sticky top-8"
    >
      <div className="p-6 border-b border-ink/5 bg-paper/30">
        <div className="flex items-center gap-4 mb-6">
          <img 
            src={selectedInfluencer.profileImage} 
            alt={selectedInfluencer.name} 
            className="w-12 h-12 rounded-full object-cover border-2 border-ink/10"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="font-bold text-xl text-ink leading-tight">{selectedInfluencer.name}</h3>
            <p className="text-ink/50 text-sm font-medium uppercase tracking-wider">AI Insights Dashboard</p>
          </div>
        </div>

        <div className="flex gap-2 p-1 bg-ink/5 rounded-xl">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-all",
                  isActive ? "bg-ink/10 text-ink shadow-sm" : "text-ink/50 hover:text-ink/80 hover:bg-ink/5"
                )}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 relative">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-ink/50"
            >
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-accent" />
              <p className="font-hand text-2xl">Analyzing data...</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="h-full"
            >
              {activeTab === 'persona' && personaData && (
                <div className="space-y-6">
                  <div className="bg-sticky-blue/30 p-6 rounded-2xl border border-sticky-blue/50">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink/50 mb-2">AI Analysis</h4>
                    <p className="font-hand text-2xl text-ink leading-relaxed">"{personaData.analysis}"</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Personality</h4>
                      <p className="font-bold text-ink">{personaData.personalityType}</p>
                    </div>
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Content Style</h4>
                      <p className="font-bold text-ink">{personaData.contentStyle}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-3">Emotional Triggers</h4>
                    <div className="flex flex-wrap gap-2">
                      {personaData.emotionalTriggers.map((trigger: string) => (
                        <span key={trigger} className="px-4 py-2 bg-ink/5 border border-ink/10 rounded-full text-sm font-bold text-ink shadow-sm">
                          {trigger}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-ink text-paper p-6 rounded-2xl flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-paper/70 mb-1">Brand Fit Score</h4>
                      <p className="text-xs text-paper/50">Based on niche alignment and audience psychographics</p>
                    </div>
                    <span className="text-4xl font-black text-accent">{personaData.brandFitScore}%</span>
                  </div>
                </div>
              )}

              {activeTab === 'roi' && roiData && (
                <div className="space-y-6">
                  <div className="bg-sticky-green/30 p-6 rounded-2xl border border-sticky-green/50">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink/50 mb-2">Prediction Summary</h4>
                    <p className="font-hand text-2xl text-ink leading-relaxed">"{roiData.summary}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Expected Engagement</h4>
                      <p className="font-bold text-2xl text-ink">{roiData.expectedEngagement.toLocaleString()}</p>
                    </div>
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Expected Clicks</h4>
                      <p className="font-bold text-2xl text-ink">{roiData.expectedClicks.toLocaleString()}</p>
                    </div>
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Conversion Rate</h4>
                      <p className="font-bold text-2xl text-ink">{roiData.conversionRate}%</p>
                    </div>
                    <div className="bg-ink/5 p-4 rounded-xl">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50 mb-1">Projected Revenue</h4>
                      <p className="font-bold text-2xl text-accent">₹{roiData.revenueProjection.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  <div className="bg-ink text-paper p-6 rounded-2xl flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-paper/70 mb-1">Estimated ROI</h4>
                      <p className="text-xs text-paper/50">Based on ₹{brandInputs.budget.toLocaleString('en-IN')} budget</p>
                    </div>
                    <span className="text-4xl font-black text-sticky-green">+{roiData.roiPercentage}%</span>
                  </div>
                  
                  <div className="bg-ink/5 p-4 rounded-xl border border-ink/5 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-wider text-ink/50">Time Saved vs Manual Analysis</span>
                    <span className="font-bold text-ink">~4.5 Hours</span>
                  </div>
                </div>
              )}

              {activeTab === 'content' && contentData && (
                <div className="space-y-6">
                  <div className="bg-ink text-paper p-6 rounded-2xl flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-paper/70 mb-1">Content Virality Score</h4>
                      <p className="text-xs text-paper/50">Predicted performance based on historical data</p>
                    </div>
                    <span className="text-4xl font-black text-sticky-yellow">{contentData.viralityScore}/100</span>
                  </div>

                  <div className="bg-sticky-pink/30 p-6 rounded-2xl border border-sticky-pink/50 relative group">
                    <button 
                      onClick={() => handleCopy(contentData.instagram.caption)}
                      className="absolute top-4 right-4 p-2 bg-ink/5 rounded-lg hover:bg-ink/10 transition-colors text-ink/50 hover:text-ink"
                    >
                      {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                    </button>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink/50 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                      Instagram Concept
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-bold uppercase text-ink/40 block mb-1">Reel Idea</span>
                        <p className="font-medium text-ink">{contentData.instagram.reelIdea}</p>
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase text-ink/40 block mb-1">Caption</span>
                        <p className="font-hand text-2xl text-ink leading-relaxed">"{contentData.instagram.caption}"</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {contentData.instagram.hashtags.map((tag: string) => (
                          <span key={tag} className="text-sm font-medium text-accent">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-sticky-blue/30 p-6 rounded-2xl border border-sticky-blue/50 relative group">
                    <button 
                      onClick={() => handleCopy(contentData.linkedin.post)}
                      className="absolute top-4 right-4 p-2 bg-ink/5 rounded-lg hover:bg-ink/10 transition-colors text-ink/50 hover:text-ink"
                    >
                      {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                    </button>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink/50 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      LinkedIn Post
                    </h4>
                    <p className="font-medium text-ink whitespace-pre-wrap">{contentData.linkedin.post}</p>
                  </div>

                  <div className="bg-ink/5 p-6 rounded-2xl border border-ink/10 relative group">
                    <button 
                      onClick={() => handleCopy(contentData.twitter.join('\n\n'))}
                      className="absolute top-4 right-4 p-2 bg-ink/5 rounded-lg hover:bg-ink/10 transition-colors text-ink/50 hover:text-ink"
                    >
                      {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                    </button>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink/50 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-ink"></span>
                      Twitter (X) Thread
                    </h4>
                    <div className="space-y-4">
                      {contentData.twitter.map((tweet: string, i: number) => (
                        <div key={i} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-ink/10 flex items-center justify-center text-xs font-bold text-ink shrink-0 shadow-sm">
                            {i + 1}
                          </div>
                          <p className="font-medium text-ink pt-1">{tweet}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
