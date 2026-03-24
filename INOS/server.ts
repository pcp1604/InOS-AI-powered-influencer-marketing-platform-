import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for YouTube
  app.get("/api/youtube/search", async (req, res) => {
    const { query } = req.query;
    const apiKey = process.env.YOUTUBE_API_KEY;
    
    if (!apiKey) {
      return res.status(400).json({ error: "YOUTUBE_API_KEY is not configured" });
    }

    try {
      const searchRes = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(query as string)}&key=${apiKey}&maxResults=3`);
      const searchData = await searchRes.json();
      
      if (!searchData.items || searchData.items.length === 0) {
         return res.json({ influencers: [] });
      }

      const channelIds = searchData.items.map((item: any) => item.id.channelId).join(',');
      
      const statsRes = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&id=${channelIds}&key=${apiKey}`);
      const statsData = await statsRes.json();

      const influencers = statsData.items.map((item: any) => {
        const subscriberCount = parseInt(item.statistics.subscriberCount || '0');
        const videoCount = parseInt(item.statistics.videoCount || '0');
        const viewCount = parseInt(item.statistics.viewCount || '0');
        
        const avgViews = videoCount > 0 ? viewCount / videoCount : 0;
        const engagementRate = subscriberCount > 0 ? (avgViews / subscriberCount) * 100 : 0;

        return {
          id: `yt_${item.id}`,
          name: item.snippet.title,
          handle: item.snippet.customUrl || `@${item.snippet.title.replace(/\s+/g, '')}`,
          platform: 'YouTube',
          followers: subscriberCount,
          engagementRate: parseFloat(engagementRate.toFixed(2)),
          niche: [query as string || 'General'],
          audienceDemographics: {
            age: '18-34',
            gender: 'Mixed',
            location: 'India'
          },
          recentContent: [item.snippet.description || "YouTube Creator"],
          profileImage: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url
        };
      });

      res.json({ influencers });
    } catch (error) {
      console.error("YouTube API Error:", error);
      res.status(500).json({ error: "Failed to fetch YouTube data" });
    }
  });

  // API route for Instagram
  app.get("/api/instagram/search", async (req, res) => {
    const { query } = req.query;
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const igAccountId = process.env.INSTAGRAM_ACCOUNT_ID;
    
    if (!accessToken || !igAccountId) {
      return res.status(400).json({ error: "Instagram API credentials not configured" });
    }
    
    try {
      // Using Business Discovery API
      const userRes = await fetch(`https://graph.facebook.com/v19.0/${igAccountId}?fields=business_discovery.username(${encodeURIComponent(query as string)}){username,website,name,ig_id,id,profile_picture_url,biography,follows_count,followers_count,media_count,media{comments_count,like_count}}&access_token=${accessToken}`);
      const userData = await userRes.json();

      if (userData.error) {
         return res.status(400).json({ error: userData.error.message });
      }

      const business = userData.business_discovery;
      
      let totalInteractions = 0;
      let mediaCount = 0;
      if (business.media && business.media.data) {
         business.media.data.forEach((m: any) => {
            totalInteractions += (m.like_count || 0) + (m.comments_count || 0);
            mediaCount++;
         });
      }
      
      const engagementRate = mediaCount > 0 && business.followers_count > 0 
        ? ((totalInteractions / mediaCount) / business.followers_count) * 100 
        : 0;

      const influencer = {
        id: `ig_${business.id}`,
        name: business.name || business.username,
        handle: `@${business.username}`,
        platform: 'Instagram',
        followers: business.followers_count,
        engagementRate: parseFloat(engagementRate.toFixed(2)),
        niche: [query as string || 'General'],
        audienceDemographics: {
          age: '18-34',
          gender: 'Mixed',
          location: 'India'
        },
        recentContent: [business.biography || "Instagram Creator"],
        profileImage: business.profile_picture_url
      };

      res.json({ influencers: [influencer] });
    } catch (error) {
      console.error("Instagram API Error:", error);
      res.status(500).json({ error: "Failed to fetch Instagram data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
