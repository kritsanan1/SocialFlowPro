interface AyrshareResponse {
  id: string;
  status: string;
  platformResponses?: Record<string, any>;
  refId?: string;
}

interface AyrsharePostData {
  post: string;
  platforms: string[];
  mediaUrls?: string[];
  profileKey?: string;
  scheduleDate?: string;
}

class AyrshareAPI {
  private apiKey: string;
  private baseUrl = "https://app.ayrshare.com/api";

  constructor() {
    // For server-side usage, only use process.env
    if (typeof process !== 'undefined' && process.env) {
      this.apiKey = process.env.AYRSHARE_API_KEY || "";
    } else if (typeof import.meta !== 'undefined' && import.meta.env) {
      // For client-side usage, use import.meta.env
      this.apiKey = import.meta.env.VITE_AYRSHARE_API_KEY || "";
    } else {
      this.apiKey = "";
    }
    
    if (!this.apiKey) {
      console.warn("Ayrshare API key not found. Set AYRSHARE_API_KEY or VITE_AYRSHARE_API_KEY environment variable.");
    }
  }

  async post(data: AyrsharePostData): Promise<AyrshareResponse> {
    if (!this.apiKey) {
      throw new Error("Ayrshare API key not configured");
    }

    try {
      const response = await fetch(`${this.baseUrl}/post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Ayrshare API error:", error);
      throw error;
    }
  }

  async getPost(postId: string): Promise<any> {
    if (!this.apiKey) {
      throw new Error("Ayrshare API key not configured");
    }

    try {
      const response = await fetch(`${this.baseUrl}/post/${postId}`, {
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Ayrshare API error:", error);
      throw error;
    }
  }

  async getAnalytics(postId: string): Promise<any> {
    if (!this.apiKey) {
      throw new Error("Ayrshare API key not configured");
    }

    try {
      const response = await fetch(`${this.baseUrl}/analytics/post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ id: postId }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Ayrshare API error:", error);
      throw error;
    }
  }
}

export const ayrshare = new AyrshareAPI();
