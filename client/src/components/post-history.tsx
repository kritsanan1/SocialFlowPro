import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Share, MessageCircle, Edit } from "lucide-react";
import { SiX, SiFacebook, SiInstagram, SiLinkedin, SiTiktok, SiPinterest } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";
import type { Post } from "@shared/schema";

const platformIcons = {
  twitter: { icon: SiX, color: "text-[#1DA1F2]" },
  facebook: { icon: SiFacebook, color: "text-[#1877F2]" },
  instagram: { icon: SiInstagram, color: "text-[#E4405F]" },
  linkedin: { icon: SiLinkedin, color: "text-[#0A66C2]" },
  tiktok: { icon: SiTiktok, color: "text-black dark:text-white" },
  pinterest: { icon: SiPinterest, color: "text-[#BD081C]" },
};

const statusColors = {
  published: "bg-green-500",
  scheduled: "bg-yellow-500", 
  draft: "bg-gray-400",
  failed: "bg-red-500",
};

const statusLabels = {
  published: "Published",
  scheduled: "Scheduled",
  draft: "Draft",
  failed: "Failed",
};

export function PostHistory() {
  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getTimeLabel = (post: Post) => {
    if (post.status === "published") {
      return `${formatDate(post.createdAt!)}`;
    }
    if (post.status === "scheduled" && post.scheduleDate) {
      return `in ${formatDate(post.scheduleDate)}`;
    }
    if (post.status === "draft") {
      return `saved ${formatDate(post.updatedAt!)}`;
    }
    return formatDate(post.createdAt!);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Posts
          </CardTitle>
          <Button variant="link" size="sm" className="text-primary hover:text-secondary">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {posts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No posts yet. Create your first post!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 ${statusColors[post.status as keyof typeof statusColors]} rounded-full`}></span>
                    <Badge variant="outline" className="text-xs">
                      {statusLabels[post.status as keyof typeof statusLabels]}
                    </Badge>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {getTimeLabel(post)}
                  </span>
                </div>
                
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
                  {post.content}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {(post.platforms as string[]).map((platform) => {
                      const platformData = platformIcons[platform as keyof typeof platformIcons];
                      if (!platformData) return null;
                      const Icon = platformData.icon;
                      return (
                        <Icon
                          key={platform}
                          className={`text-sm ${platformData.color}`}
                        />
                      );
                    })}
                  </div>
                  
                  {post.status === "published" ? (
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center">
                        <Heart className="w-3 h-3 mr-1" />
                        127
                      </span>
                      <span className="flex items-center">
                        <Share className="w-3 h-3 mr-1" />
                        23
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        8
                      </span>
                    </div>
                  ) : post.status === "scheduled" || post.status === "draft" ? (
                    <Button variant="link" size="sm" className="text-xs text-primary hover:text-secondary p-0 h-auto">
                      {post.status === "scheduled" ? "Edit" : "Continue"}
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
