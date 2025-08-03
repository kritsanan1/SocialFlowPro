import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPostSchema, insertPostHistorySchema, insertAnalyticsSchema, insertTeamSchema, insertAiSuggestionSchema } from "@shared/schema";
import { ayrshare } from "../client/src/lib/ayrshare";

export async function registerRoutes(app: Express): Promise<Server> {
  // Mock user session middleware (in real app, use proper auth)
  const getCurrentUser = () => ({ id: "user-1", username: "demo-user" });

  // Posts endpoints
  app.post("/api/posts", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const postData = insertPostSchema.parse({
        ...req.body,
        userId: currentUser.id
      });

      const post = await storage.createPost(postData);

      // If scheduled, set status to scheduled
      if (postData.scheduleDate && new Date(postData.scheduleDate) > new Date()) {
        await storage.updatePost(post.id, { status: "scheduled" });
      } else if (req.body.publishNow) {
        // Publish immediately via Ayrshare
        try {
          const ayrshareResponse = await ayrshare.post({
            post: postData.content,
            platforms: postData.platforms as string[],
            mediaUrls: postData.mediaUrl ? [postData.mediaUrl] : undefined,
            profileKey: postData.profileKey || undefined
          });

          await storage.updatePost(post.id, { 
            status: "published",
            ayrshareId: ayrshareResponse.id 
          });

          await storage.createPostHistory({
            postId: post.id,
            status: "published",
            response: ayrshareResponse,
            platformResponses: ayrshareResponse.platformResponses || {}
          });

        } catch (error) {
          await storage.updatePost(post.id, { status: "failed" });
          await storage.createPostHistory({
            postId: post.id,
            status: "failed",
            response: { error: error instanceof Error ? error.message : String(error) }
          });
        }
      }

      res.json(post);
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : String(error) });
    }
  });

  app.get("/api/posts", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const posts = await storage.getPostsByUser(currentUser.id);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
  });

  app.get("/api/posts/:id", async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/posts/:id", async (req, res) => {
    try {
      const updates = req.body;
      const post = await storage.updatePost(req.params.id, updates);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/posts/:id", async (req, res) => {
    try {
      const deleted = await storage.deletePost(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Post history endpoints
  app.get("/api/posts/:id/history", async (req, res) => {
    try {
      const history = await storage.getPostHistory(req.params.id);
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Analytics endpoints
  app.get("/api/analytics", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const analytics = await storage.getAnalyticsByUser(currentUser.id);
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/analytics/:postId", async (req, res) => {
    try {
      const analytics = await storage.getAnalyticsByPost(req.params.postId);
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // AI Suggestions endpoints
  app.get("/api/ai-suggestions", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const suggestions = await storage.getAiSuggestionsByUser(currentUser.id);
      res.json(suggestions);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/ai-suggestions", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const suggestionData = insertAiSuggestionSchema.parse({
        ...req.body,
        userId: currentUser.id
      });

      const suggestion = await storage.createAiSuggestion(suggestionData);
      res.json(suggestion);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Team endpoints
  app.get("/api/team", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const teams = await storage.getTeamsByUser(currentUser.id);
      res.json(teams);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/team", async (req, res) => {
    try {
      const currentUser = getCurrentUser();
      const teamData = insertTeamSchema.parse({
        ...req.body,
        userId: currentUser.id
      });

      const team = await storage.createTeam(teamData);
      res.json(team);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Scheduled posts processing endpoint
  app.post("/api/process-scheduled", async (req, res) => {
    try {
      const scheduledPosts = await storage.getScheduledPosts();
      const results = [];

      for (const post of scheduledPosts) {
        try {
          const ayrshareResponse = await ayrshare.post({
            post: post.content,
            platforms: post.platforms as string[],
            mediaUrls: post.mediaUrl ? [post.mediaUrl] : undefined,
            profileKey: post.profileKey || undefined
          });

          await storage.updatePost(post.id, { 
            status: "published",
            ayrshareId: ayrshareResponse.id 
          });

          await storage.createPostHistory({
            postId: post.id,
            status: "published",
            response: ayrshareResponse,
            platformResponses: ayrshareResponse.platformResponses || {}
          });

          results.push({ postId: post.id, status: "published" });

        } catch (error) {
          await storage.updatePost(post.id, { status: "failed" });
          await storage.createPostHistory({
            postId: post.id,
            status: "failed",
            response: { error: error.message }
          });

          results.push({ postId: post.id, status: "failed", error: error.message });
        }
      }

      res.json({ processed: results.length, results });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
