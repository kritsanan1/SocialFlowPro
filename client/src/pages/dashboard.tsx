import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { Rocket, CalendarPlus, Download, Link } from "lucide-react";
import { EnhancedHeader } from "@/components/enhanced-header";
import { PostForm } from "@/components/post-form";
import { PostHistory } from "@/components/post-history";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";
import { TeamManagement } from "@/components/team-management";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const { t } = useLanguage();
  const [todayPosts] = useState(12);
  const [engagementRate] = useState(89);

  // Mock user data
  const user = {
    name: "John Doe",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-800 transition-colors duration-300">
      <EnhancedHeader user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            <PostForm />
            
            {/* Team Management - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:block">
              <TeamManagement />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t("dashboard.postsToday")}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{todayPosts}</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Rocket className="text-primary w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-xs text-green-500 mt-2">
                    <span className="inline-block transform rotate-45">↗</span>
                    +23% from yesterday
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t("dashboard.engagement")}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{engagementRate}%</p>
                    </div>
                    <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <span className="text-green-500">❤️</span>
                    </div>
                  </div>
                  <p className="text-xs text-green-500 mt-2">
                    <span className="inline-block transform rotate-45">↗</span>
                    +5% this week
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Post History */}
            <PostHistory />

            {/* Analytics Dashboard */}
            <AnalyticsDashboard />

            {/* Team Management - Shown on mobile */}
            <div className="lg:hidden">
              <TeamManagement />
            </div>

            {/* Quick Actions */}
            <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t("dashboard.quickActions")}</h3>
                <div className="space-y-3">
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-3 h-auto hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                      <CalendarPlus className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{t("action.scheduleBulk")}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("action.scheduleBulk.description")}</p>
                    </div>
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full justify-start p-3 h-auto hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center mr-3">
                      <Download className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{t("action.exportAnalytics")}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("action.exportAnalytics.description")}</p>
                    </div>
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full justify-start p-3 h-auto hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center mr-3">
                      <Link className="w-4 h-4 text-yellow-500" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{t("action.connectAccounts")}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("action.connectAccounts.description")}</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
