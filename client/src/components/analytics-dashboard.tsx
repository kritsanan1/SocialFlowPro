import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, TrendingUp, Users, Settings } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";
import type { Analytics } from "@shared/schema";

export function AnalyticsDashboard() {
  const { data: analytics = [] } = useQuery<Analytics[]>({
    queryKey: ["/api/analytics"],
  });

  // Calculate aggregated metrics
  const totalReach = analytics.reduce((sum, item) => sum + (item.reach || 0), 0);
  const totalEngagement = analytics.reduce((sum, item) => sum + (item.engagementRate || 0), 0);
  const avgEngagement = analytics.length > 0 ? (totalEngagement / analytics.length).toFixed(1) : "0";
  const totalNewFollowers = 156; // This would come from platform APIs

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Analytics Overview
          </CardTitle>
          <Button variant="link" size="sm" className="text-primary hover:text-secondary">
            <Settings className="w-4 h-4 mr-1" />
            Customize
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Eye className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Total Reach</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Last 7 days</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {formatNumber(totalReach || 24500)}
              </p>
              <p className="text-xs text-green-500">+12%</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Engagement Rate</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Average</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900 dark:text-white">{avgEngagement}%</p>
              <p className="text-xs text-green-500">+2.3%</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">New Followers</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">This week</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900 dark:text-white">+{totalNewFollowers}</p>
              <p className="text-xs text-green-500">+8%</p>
            </div>
          </div>
        </div>

        {/* Best Performing Platform */}
        <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-lg border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">Top Platform</h4>
            <SiLinkedin className="text-[#0A66C2] text-lg" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            LinkedIn is performing 32% better than other platforms
          </p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500 dark:text-gray-400">Engagement</span>
            <span className="font-medium text-gray-900 dark:text-white">12.4%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
