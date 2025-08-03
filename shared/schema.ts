import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  profileKey: text("profile_key"),
  theme: text("theme").default("light"),
  language: text("language").default("en"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  platforms: jsonb("platforms").$type<string[]>().notNull(),
  mediaUrl: text("media_url"),
  scheduleDate: timestamp("schedule_date"),
  profileKey: text("profile_key"),
  userId: varchar("user_id").notNull(),
  status: text("status").notNull().default("draft"), // draft, scheduled, published, failed
  ayrshareId: text("ayrshare_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const postHistory = pgTable("post_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull(),
  status: text("status").notNull(),
  response: jsonb("response"),
  platformResponses: jsonb("platform_responses"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull(),
  platform: text("platform").notNull(),
  engagementRate: integer("engagement_rate").default(0),
  reach: integer("reach").default(0),
  impressions: integer("impressions").default(0),
  likes: integer("likes").default(0),
  shares: integer("shares").default(0),
  comments: integer("comments").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const teams = pgTable("teams", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  teamMemberId: varchar("team_member_id").notNull(),
  role: text("role").notNull().default("member"), // admin, manager, member
  status: text("status").notNull().default("active"), // active, pending, inactive
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiSuggestions = pgTable("ai_suggestions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id"),
  userId: varchar("user_id").notNull(),
  suggestionType: text("suggestion_type").notNull(), // content, timing, platform, hashtag
  suggestionContent: text("suggestion_content").notNull(),
  confidence: integer("confidence").default(0),
  applied: boolean("applied").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  ayrshareId: true,
});

export const insertPostHistorySchema = createInsertSchema(postHistory).omit({
  id: true,
  createdAt: true,
});

export const insertAnalyticsSchema = createInsertSchema(analytics).omit({
  id: true,
  lastUpdated: true,
});

export const insertTeamSchema = createInsertSchema(teams).omit({
  id: true,
  createdAt: true,
});

export const insertAiSuggestionSchema = createInsertSchema(aiSuggestions).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type PostHistory = typeof postHistory.$inferSelect;
export type InsertPostHistory = z.infer<typeof insertPostHistorySchema>;
export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type Team = typeof teams.$inferSelect;
export type InsertTeam = z.infer<typeof insertTeamSchema>;
export type AiSuggestion = typeof aiSuggestions.$inferSelect;
export type InsertAiSuggestion = z.infer<typeof insertAiSuggestionSchema>;

// Platform enum
export const SOCIAL_PLATFORMS = {
  TWITTER: "twitter",
  FACEBOOK: "facebook", 
  INSTAGRAM: "instagram",
  LINKEDIN: "linkedin",
  TIKTOK: "tiktok",
  PINTEREST: "pinterest",
  SNAPCHAT: "snapchat",
} as const;

export type SocialPlatform = typeof SOCIAL_PLATFORMS[keyof typeof SOCIAL_PLATFORMS];
