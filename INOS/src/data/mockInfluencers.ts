export interface Influencer {
  id: string;
  name: string;
  handle: string;
  platform: 'Instagram' | 'TikTok' | 'YouTube' | 'LinkedIn' | 'Twitter';
  followers: number;
  engagementRate: number;
  niche: string[];
  audienceDemographics: {
    age: string;
    gender: string;
    location: string;
  };
  recentContent: string[];
  profileImage: string;
}

export const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    handle: '@priya_lifestyle',
    platform: 'Instagram',
    followers: 1250000,
    engagementRate: 4.2,
    niche: ['Lifestyle', 'Fashion', 'Travel'],
    audienceDemographics: {
      age: '18-34',
      gender: '70% Female',
      location: 'Mumbai, Delhi'
    },
    recentContent: [
      "Just touched down in Goa! The vibes here are immaculate. ✨",
      "My top 5 festive wardrobe essentials you need right now.",
      "A day in the life of a digital creator in Mumbai. Cutting chai and emails."
    ],
    profileImage: 'https://picsum.photos/seed/priya/200/200'
  },
  {
    id: '2',
    name: 'Rahul Tech',
    handle: '@rahul_codes',
    platform: 'YouTube',
    followers: 850000,
    engagementRate: 6.5,
    niche: ['Technology', 'Coding', 'Gadgets'],
    audienceDemographics: {
      age: '18-24',
      gender: '85% Male',
      location: 'Bangalore, Pune'
    },
    recentContent: [
      "I built an AI app in 24 hours. Here's what happened.",
      "Top 5 laptops for programmers in India under ₹60,000.",
      "Why Python is still the king of AI."
    ],
    profileImage: 'https://picsum.photos/seed/rahul/200/200'
  },
  {
    id: '3',
    name: 'Aisha Fitness',
    handle: '@aisha_fit',
    platform: 'TikTok',
    followers: 2100000,
    engagementRate: 8.1,
    niche: ['Fitness', 'Health', 'Wellness'],
    audienceDemographics: {
      age: '18-34',
      gender: '60% Female',
      location: 'Delhi, Chandigarh'
    },
    recentContent: [
      "15-minute Desi HIIT workout you can do anywhere! 🏋️‍♀️",
      "What I eat in a day to stay lean and strong (Indian diet).",
      "Stop doing your squats like this! Form check."
    ],
    profileImage: 'https://picsum.photos/seed/aisha/200/200'
  },
  {
    id: '4',
    name: 'Vikram Business',
    handle: '@vikram_daily',
    platform: 'Twitter',
    followers: 420000,
    engagementRate: 3.8,
    niche: ['Business', 'Startups', 'Finance'],
    audienceDemographics: {
      age: '25-44',
      gender: '65% Male',
      location: 'Mumbai, Bangalore'
    },
    recentContent: [
      "The biggest mistake Indian founders make is building before selling. A thread 🧵",
      "Just invested in a new AI startup from Bangalore. The future is here.",
      "If you're not using AI to automate your workflows, you're falling behind."
    ],
    profileImage: 'https://picsum.photos/seed/vikram/200/200'
  },
  {
    id: '5',
    name: 'Kavya Bakes',
    handle: '@kavya_bakes',
    platform: 'Instagram',
    followers: 680000,
    engagementRate: 5.4,
    niche: ['Food', 'Baking', 'Desserts'],
    audienceDemographics: {
      age: '25-44',
      gender: '80% Female',
      location: 'Chennai, Hyderabad'
    },
    recentContent: [
      "The ultimate eggless chocolate chip cookie recipe. Secret ingredient revealed! 🍪",
      "Decorating a 3-tier wedding cake for a big fat Indian wedding.",
      "Vegan brownies that actually taste good."
    ],
    profileImage: 'https://picsum.photos/seed/kavya/200/200'
  },
  {
    id: '6',
    name: 'Rohan Explorer',
    handle: '@rohan_explores',
    platform: 'YouTube',
    followers: 1500000,
    engagementRate: 5.9,
    niche: ['Travel', 'Adventure', 'Photography'],
    audienceDemographics: {
      age: '18-34',
      gender: '55% Male',
      location: 'Pan India'
    },
    recentContent: [
      "Surviving 48 hours in the Spiti Valley.",
      "The hidden gems of Kerala backwaters.",
      "My camera gear setup for 2026."
    ],
    profileImage: 'https://picsum.photos/seed/rohan/200/200'
  }
];
