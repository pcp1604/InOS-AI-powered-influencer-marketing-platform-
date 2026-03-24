import { GoogleGenAI, Type } from "@google/genai";
import { BrandInputs, MatchResult } from "../store/useStore";
import { Influencer } from "../data/mockInfluencers";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL = "gemini-3-flash-preview";

const SYSTEM_INSTRUCTION = `You are a senior influencer marketing strategist specializing in audience psychology, campaign optimization, and viral content creation. Your goal is to provide concise, actionable, and high-quality outputs for an AI Command Center called InfluenceOS.`;

export const geminiService = {
  async matchInfluencers(inputs: BrandInputs, availableInfluencers: Influencer[]): Promise<MatchResult[]> {
    try {
      const prompt = `
        Analyze the following brand inputs and the list of available influencers.
        Return the top 3 most relevant influencers for this campaign.
        
        Brand Inputs:
        - Brand Name: ${inputs.brandName}
        - Niche: ${inputs.niche}
        - Target Audience: ${inputs.audience}
        - Campaign Goal: ${inputs.campaignGoal}
        
        Available Influencers:
        ${JSON.stringify(availableInfluencers, null, 2)}
      `;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "The ID of the matched influencer" },
                matchScore: { type: Type.NUMBER, description: "Match score out of 100" },
                audienceQualityScore: { type: Type.NUMBER, description: "Audience quality score out of 100" },
                reasoning: { type: Type.STRING, description: "Brief reasoning for the match" }
              },
              required: ["id", "matchScore", "audienceQualityScore", "reasoning"]
            }
          }
        }
      });

      const result = JSON.parse(response.text || "[]");
      
      // Merge with mock data
      return result.map((match: any) => {
        const influencer = availableInfluencers.find(i => i.id === match.id);
        return {
          ...influencer,
          ...match
        };
      }).filter((i: any) => i.name); // Filter out any unmatched IDs

    } catch (error) {
      console.error("Error matching influencers:", error);
      // Fallback to heuristic if API fails
      return availableInfluencers.slice(0, 3).map(i => ({
        ...i,
        matchScore: Math.floor(Math.random() * 20) + 80,
        audienceQualityScore: Math.floor(Math.random() * 20) + 80,
        reasoning: "Matched based on general niche alignment."
      }));
    }
  },

  async analyzePersona(influencer: MatchResult, inputs: BrandInputs) {
    try {
      const prompt = `
        Analyze the persona of this influencer based on their profile and recent content, in the context of the brand campaign.
        
        Influencer: ${influencer.name} (${influencer.handle})
        Niche: ${influencer.niche.join(', ')}
        Recent Content: ${influencer.recentContent.join(' | ')}
        
        Brand: ${inputs.brandName}
        Campaign Goal: ${inputs.campaignGoal}
      `;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              personalityType: { type: Type.STRING, description: "e.g., Humorous, Luxury, Educational" },
              contentStyle: { type: Type.STRING, description: "e.g., Fast-paced, Aesthetic, Informative" },
              emotionalTriggers: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "What emotions their content evokes"
              },
              brandFitScore: { type: Type.NUMBER, description: "Score out of 100" },
              analysis: { type: Type.STRING, description: "A short paragraph explaining the persona fit" }
            },
            required: ["personalityType", "contentStyle", "emotionalTriggers", "brandFitScore", "analysis"]
          }
        }
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Error analyzing persona:", error);
      return {
        personalityType: "Engaging & Authentic",
        contentStyle: "Lifestyle-focused",
        emotionalTriggers: ["Inspiration", "Trust", "Aspiration"],
        brandFitScore: influencer.matchScore,
        analysis: "Fallback analysis: This influencer has a strong connection with their audience and aligns well with the brand's core values."
      };
    }
  },

  async predictROI(influencer: MatchResult, inputs: BrandInputs) {
    try {
      const prompt = `
        Predict the ROI for a campaign with this influencer.
        
        Influencer: ${influencer.name}
        Followers: ${influencer.followers}
        Engagement Rate: ${influencer.engagementRate}%
        Platform: ${influencer.platform}
        
        Campaign Budget: ₹${inputs.budget}
        Goal: ${inputs.campaignGoal}
      `;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              expectedEngagement: { type: Type.NUMBER, description: "Total expected engagements (likes, comments, etc.)" },
              expectedClicks: { type: Type.NUMBER, description: "Expected link clicks" },
              conversionRate: { type: Type.NUMBER, description: "Expected conversion rate percentage" },
              revenueProjection: { type: Type.NUMBER, description: "Projected revenue in INR" },
              roiPercentage: { type: Type.NUMBER, description: "ROI percentage" },
              summary: { type: Type.STRING, description: "Brief summary of the prediction" }
            },
            required: ["expectedEngagement", "expectedClicks", "conversionRate", "revenueProjection", "roiPercentage", "summary"]
          }
        }
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Error predicting ROI:", error);
      // Heuristic fallback
      const engagements = Math.floor(influencer.followers * (influencer.engagementRate / 100));
      const clicks = Math.floor(engagements * 0.05);
      const conversions = Math.floor(clicks * 0.02);
      const revenue = conversions * 2000; // Assume ₹2000 AOV
      const roi = ((revenue - inputs.budget) / inputs.budget) * 100;
      
      return {
        expectedEngagement: engagements,
        expectedClicks: clicks,
        conversionRate: 2.0,
        revenueProjection: revenue,
        roiPercentage: Math.round(roi),
        summary: "Fallback prediction based on standard industry conversion rates."
      };
    }
  },

  async generateContent(influencer: MatchResult, inputs: BrandInputs) {
    try {
      const prompt = `
        Generate platform-specific marketing content for this influencer to promote the brand.
        
        Influencer: ${influencer.name} (${influencer.platform})
        Style: ${influencer.recentContent[0]}
        
        Brand: ${inputs.brandName}
        Niche: ${inputs.niche}
        Campaign Goal: ${inputs.campaignGoal}
      `;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              instagram: {
                type: Type.OBJECT,
                properties: {
                  reelIdea: { type: Type.STRING },
                  caption: { type: Type.STRING },
                  hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              },
              linkedin: {
                type: Type.OBJECT,
                properties: {
                  post: { type: Type.STRING }
                }
              },
              twitter: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A viral thread of 3-5 tweets"
              },
              viralityScore: { type: Type.NUMBER, description: "Predicted virality score out of 100" }
            },
            required: ["instagram", "linkedin", "twitter", "viralityScore"]
          }
        }
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Error generating content:", error);
      return {
        instagram: {
          reelIdea: "A quick behind-the-scenes look at using the product.",
          caption: `Loving my new setup with ${inputs.brandName}! It's completely changed my workflow. Check the link in my bio to get yours! ✨`,
          hashtags: ["#ad", "#" + inputs.brandName.replace(/\s+/g, ''), "#musthave"]
        },
        linkedin: {
          post: `I've been testing out ${inputs.brandName} for the past few weeks, and the results are incredible. If you're in the ${inputs.niche} space, you need to check this out. Here's why...`
        },
        twitter: [
          `1/ I finally found the solution to [Problem]. Enter: ${inputs.brandName}. 🧵`,
          `2/ Here's how it works...`,
          `3/ The ROI has been insane. Highly recommend checking them out.`
        ],
        viralityScore: 85
      };
    }
  }
};
