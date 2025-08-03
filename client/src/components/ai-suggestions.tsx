import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { AiSuggestion } from "@shared/schema";

interface AiSuggestionsProps {
  onApplySuggestion: (suggestion: string) => void;
}

export function AiSuggestions({ onApplySuggestion }: AiSuggestionsProps) {
  const [isVisible, setIsVisible] = useState(true);

  const { data: suggestions = [] } = useQuery<AiSuggestion[]>({
    queryKey: ["/api/ai-suggestions"],
    enabled: isVisible,
  });

  // Generate some example suggestions for demo
  const exampleSuggestions = [
    {
      id: "1",
      suggestionContent: "Share behind-the-scenes content to increase engagement by 40%",
      suggestionType: "content",
      confidence: 85,
    },
    {
      id: "2", 
      suggestionContent: "Add a call-to-action to boost interaction rates",
      suggestionType: "content",
      confidence: 78,
    },
    {
      id: "3",
      suggestionContent: "Post between 9-11 AM for maximum reach",
      suggestionType: "timing",
      confidence: 92,
    },
  ];

  const displaySuggestions = suggestions.length > 0 ? suggestions : exampleSuggestions;

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-lg p-4 mb-6 border border-primary/20">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Content Suggestions</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Based on your previous posts and current trends, here are some content ideas:
          </p>
          <div className="space-y-2">
            {displaySuggestions.slice(0, 2).map((suggestion, index) => (
              <Card key={suggestion.id || index} className="border border-gray-200 dark:border-gray-600">
                <CardContent className="p-3">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    "{suggestion.suggestionContent}"
                  </p>
                  <Button
                    variant="link"
                    size="sm"
                    className="text-primary hover:text-secondary mt-1 p-0 h-auto"
                    onClick={() => onApplySuggestion(suggestion.suggestionContent)}
                  >
                    Use this suggestion
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
          onClick={() => setIsVisible(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
