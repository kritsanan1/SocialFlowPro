import { 
  type User, 
  type InsertUser, 
  type Post, 
  type InsertPost,
  type PostHistory,
  type InsertPostHistory,
  type Analytics,
  type InsertAnalytics,
  type Team,
  type InsertTeam,
  type AiSuggestion,
  type InsertAiSuggestion
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Post methods
  createPost(post: InsertPost): Promise<Post>;
  getPost(id: string): Promise<Post | undefined>;
  getPostsByUser(userId: string): Promise<Post[]>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined>;
  deletePost(id: string): Promise<boolean>;
  getScheduledPosts(): Promise<Post[]>;

  // Post history methods
  createPostHistory(history: InsertPostHistory): Promise<PostHistory>;
  getPostHistory(postId: string): Promise<PostHistory[]>;

  // Analytics methods
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  getAnalyticsByPost(postId: string): Promise<Analytics[]>;
  getAnalyticsByUser(userId: string): Promise<Analytics[]>;
  updateAnalytics(id: string, updates: Partial<Analytics>): Promise<Analytics | undefined>;

  // Team methods
  createTeam(team: InsertTeam): Promise<Team>;
  getTeamsByUser(userId: string): Promise<Team[]>;
  getTeamMembers(userId: string): Promise<Team[]>;
  updateTeam(id: string, updates: Partial<Team>): Promise<Team | undefined>;
  deleteTeam(id: string): Promise<boolean>;

  // AI Suggestions methods
  createAiSuggestion(suggestion: InsertAiSuggestion): Promise<AiSuggestion>;
  getAiSuggestionsByUser(userId: string): Promise<AiSuggestion[]>;
  getAiSuggestionsByPost(postId: string): Promise<AiSuggestion[]>;
  updateAiSuggestion(id: string, updates: Partial<AiSuggestion>): Promise<AiSuggestion | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private posts: Map<string, Post>;
  private postHistory: Map<string, PostHistory>;
  private analytics: Map<string, Analytics>;
  private teams: Map<string, Team>;
  private aiSuggestions: Map<string, AiSuggestion>;

  constructor() {
    this.users = new Map();
    this.posts = new Map();
    this.postHistory = new Map();
    this.analytics = new Map();
    this.teams = new Map();
    this.aiSuggestions = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      profileKey: insertUser.profileKey || null,
      theme: insertUser.theme || null,
      language: insertUser.language || null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser: User = { 
      ...user, 
      ...updates,
      profileKey: updates.profileKey ?? user.profileKey,
      theme: updates.theme ?? user.theme,
      language: updates.language ?? user.language,
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Post methods
  async createPost(insertPost: InsertPost): Promise<Post> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
      ayrshareId: null
    };
    this.posts.set(id, post);
    return post;
  }

  async getPost(id: string): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async getPostsByUser(userId: string): Promise<Post[]> {
    return Array.from(this.posts.values())
      .filter(post => post.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;
    
    const updatedPost = { ...post, ...updates, updatedAt: new Date() };
    this.posts.set(id, updatedPost);
    return updatedPost;
  }

  async deletePost(id: string): Promise<boolean> {
    return this.posts.delete(id);
  }

  async getScheduledPosts(): Promise<Post[]> {
    const now = new Date();
    return Array.from(this.posts.values())
      .filter(post => 
        post.status === "scheduled" && 
        post.scheduleDate && 
        new Date(post.scheduleDate) <= now
      );
  }

  // Post history methods
  async createPostHistory(insertHistory: InsertPostHistory): Promise<PostHistory> {
    const id = randomUUID();
    const history: PostHistory = {
      ...insertHistory,
      id,
      createdAt: new Date()
    };
    this.postHistory.set(id, history);
    return history;
  }

  async getPostHistory(postId: string): Promise<PostHistory[]> {
    return Array.from(this.postHistory.values())
      .filter(history => history.postId === postId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  // Analytics methods
  async createAnalytics(insertAnalytics: InsertAnalytics): Promise<Analytics> {
    const id = randomUUID();
    const analytics: Analytics = {
      ...insertAnalytics,
      id,
      lastUpdated: new Date()
    };
    this.analytics.set(id, analytics);
    return analytics;
  }

  async getAnalyticsByPost(postId: string): Promise<Analytics[]> {
    return Array.from(this.analytics.values())
      .filter(analytics => analytics.postId === postId);
  }

  async getAnalyticsByUser(userId: string): Promise<Analytics[]> {
    const userPosts = await this.getPostsByUser(userId);
    const postIds = userPosts.map(post => post.id);
    
    return Array.from(this.analytics.values())
      .filter(analytics => postIds.includes(analytics.postId));
  }

  async updateAnalytics(id: string, updates: Partial<Analytics>): Promise<Analytics | undefined> {
    const analytics = this.analytics.get(id);
    if (!analytics) return undefined;
    
    const updatedAnalytics = { ...analytics, ...updates, lastUpdated: new Date() };
    this.analytics.set(id, updatedAnalytics);
    return updatedAnalytics;
  }

  // Team methods
  async createTeam(insertTeam: InsertTeam): Promise<Team> {
    const id = randomUUID();
    const team: Team = {
      ...insertTeam,
      id,
      createdAt: new Date()
    };
    this.teams.set(id, team);
    return team;
  }

  async getTeamsByUser(userId: string): Promise<Team[]> {
    return Array.from(this.teams.values())
      .filter(team => team.userId === userId);
  }

  async getTeamMembers(userId: string): Promise<Team[]> {
    return Array.from(this.teams.values())
      .filter(team => team.teamMemberId === userId);
  }

  async updateTeam(id: string, updates: Partial<Team>): Promise<Team | undefined> {
    const team = this.teams.get(id);
    if (!team) return undefined;
    
    const updatedTeam = { ...team, ...updates };
    this.teams.set(id, updatedTeam);
    return updatedTeam;
  }

  async deleteTeam(id: string): Promise<boolean> {
    return this.teams.delete(id);
  }

  // AI Suggestions methods
  async createAiSuggestion(insertSuggestion: InsertAiSuggestion): Promise<AiSuggestion> {
    const id = randomUUID();
    const suggestion: AiSuggestion = {
      ...insertSuggestion,
      id,
      createdAt: new Date()
    };
    this.aiSuggestions.set(id, suggestion);
    return suggestion;
  }

  async getAiSuggestionsByUser(userId: string): Promise<AiSuggestion[]> {
    return Array.from(this.aiSuggestions.values())
      .filter(suggestion => suggestion.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getAiSuggestionsByPost(postId: string): Promise<AiSuggestion[]> {
    return Array.from(this.aiSuggestions.values())
      .filter(suggestion => suggestion.postId === postId);
  }

  async updateAiSuggestion(id: string, updates: Partial<AiSuggestion>): Promise<AiSuggestion | undefined> {
    const suggestion = this.aiSuggestions.get(id);
    if (!suggestion) return undefined;
    
    const updatedSuggestion = { ...suggestion, ...updates };
    this.aiSuggestions.set(id, updatedSuggestion);
    return updatedSuggestion;
  }
}

export const storage = new MemStorage();
