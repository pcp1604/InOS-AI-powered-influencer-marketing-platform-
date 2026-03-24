import { create } from 'zustand';
import { Influencer, mockInfluencers } from '../data/mockInfluencers';

export interface BrandInputs {
  brandName: string;
  niche: string;
  audience: string;
  campaignGoal: string;
  budget: number;
}

export interface MatchResult extends Influencer {
  matchScore: number;
  audienceQualityScore: number;
  reasoning: string;
}

interface AppState {
  brandInputs: BrandInputs;
  setBrandInputs: (inputs: Partial<BrandInputs>) => void;
  
  matchedInfluencers: MatchResult[];
  setMatchedInfluencers: (influencers: MatchResult[]) => void;
  
  selectedInfluencer: MatchResult | null;
  setSelectedInfluencer: (influencer: MatchResult | null) => void;
  
  isMatching: boolean;
  setIsMatching: (isMatching: boolean) => void;
  
  activeTab: 'persona' | 'roi' | 'content';
  setActiveTab: (tab: 'persona' | 'roi' | 'content') => void;

  influencers: Influencer[];
  isLoadingInfluencers: boolean;
  searchInfluencers: (query: string) => Promise<void>;
}

export const useStore = create<AppState>((set) => ({
  brandInputs: {
    brandName: '',
    niche: '',
    audience: '',
    campaignGoal: '',
    budget: 50000,
  },
  setBrandInputs: (inputs) => set((state) => ({ 
    brandInputs: { ...state.brandInputs, ...inputs } 
  })),
  
  matchedInfluencers: [],
  setMatchedInfluencers: (influencers) => set({ matchedInfluencers: influencers }),
  
  selectedInfluencer: null,
  setSelectedInfluencer: (influencer) => set({ selectedInfluencer: influencer }),
  
  isMatching: false,
  setIsMatching: (isMatching) => set({ isMatching }),
  
  activeTab: 'persona',
  setActiveTab: (tab) => set({ activeTab: tab }),

  influencers: mockInfluencers,
  isLoadingInfluencers: false,
  searchInfluencers: async (query: string) => {
    if (!query.trim()) {
      set({ influencers: mockInfluencers });
      return;
    }

    set({ isLoadingInfluencers: true });
    try {
      const [ytRes, igRes] = await Promise.allSettled([
        fetch(`/api/youtube/search?query=${encodeURIComponent(query)}`).then(res => res.json()),
        fetch(`/api/instagram/search?query=${encodeURIComponent(query)}`).then(res => res.json())
      ]);

      let newInfluencers: Influencer[] = [];

      if (ytRes.status === 'fulfilled' && ytRes.value.influencers) {
        newInfluencers = [...newInfluencers, ...ytRes.value.influencers];
      }
      if (igRes.status === 'fulfilled' && igRes.value.influencers) {
        newInfluencers = [...newInfluencers, ...igRes.value.influencers];
      }

      if (newInfluencers.length === 0) {
        console.warn("Real APIs returned no data (keys might be missing). Falling back to mock data.");
        set({ influencers: mockInfluencers, isLoadingInfluencers: false });
      } else {
        set({ influencers: newInfluencers, isLoadingInfluencers: false });
      }
    } catch (error) {
      console.error("Error fetching influencers:", error);
      set({ influencers: mockInfluencers, isLoadingInfluencers: false });
    }
  }
}));
