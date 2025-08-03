import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Team } from "@shared/schema";

export function TeamManagement() {
  const { data: teams = [] } = useQuery<Team[]>({
    queryKey: ["/api/team"],
  });

  // Mock team members for demo
  const mockTeamMembers = [
    {
      id: "1",
      name: "Sarah Chen",
      role: "Content Manager",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b402?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
      status: "online",
    },
    {
      id: "2", 
      name: "Mike Johnson",
      role: "Designer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
      status: "away",
    },
    {
      id: "3",
      name: "Lisa Rodriguez", 
      role: "Social Media Specialist",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
      status: "online",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "away": return "bg-yellow-500";
      case "offline": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "manager": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"; 
      case "content manager": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "designer": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  return (
    <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Team Collaboration
          </CardTitle>
          <Button variant="link" size="sm" className="text-primary hover:text-secondary">
            <Plus className="w-4 h-4 mr-1" />
            Invite Member
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 gap-4">
          {mockTeamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span 
                  className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(member.status)} rounded-full border-2 border-white dark:border-gray-800`}
                ></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {member.name}
                </p>
                <Badge variant="secondary" className={`text-xs ${getRoleColor(member.role)}`}>
                  {member.role}
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="text-xs">
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>

        {teams.length === 0 && (
          <div className="text-center py-4 border-t border-gray-200 dark:border-gray-700 mt-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No team members yet. Invite colleagues to collaborate!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
