import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, Clock, Send, Upload, Info } from "lucide-react";
import { SiX, SiFacebook, SiInstagram, SiLinkedin, SiTiktok, SiPinterest } from "react-icons/si";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertPostSchema, SOCIAL_PLATFORMS } from "@shared/schema";
import { z } from "zod";
import { AiSuggestions } from "./ai-suggestions";
import { useLanguage } from "@/contexts/language-context";

const formSchema = insertPostSchema.extend({
  publishNow: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

const platformIcons = {
  [SOCIAL_PLATFORMS.TWITTER]: { icon: SiX, color: "text-[#1DA1F2]", name: "Twitter" },
  [SOCIAL_PLATFORMS.FACEBOOK]: { icon: SiFacebook, color: "text-[#1877F2]", name: "Facebook" },
  [SOCIAL_PLATFORMS.INSTAGRAM]: { icon: SiInstagram, color: "text-[#E4405F]", name: "Instagram" },
  [SOCIAL_PLATFORMS.LINKEDIN]: { icon: SiLinkedin, color: "text-[#0A66C2]", name: "LinkedIn" },
  [SOCIAL_PLATFORMS.TIKTOK]: { icon: SiTiktok, color: "text-black dark:text-white", name: "TikTok" },
  [SOCIAL_PLATFORMS.PINTEREST]: { icon: SiPinterest, color: "text-[#BD081C]", name: "Pinterest" },
};

export function PostForm() {
  const [contentLength, setContentLength] = useState(0);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      platforms: [],
      mediaUrl: "",
      scheduleDate: null,
      profileKey: "",
      status: "draft",
      publishNow: false,
    },
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/posts", data);
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      
      if (variables.publishNow) {
        toast({
          title: t("message.postPublished"),
          description: t("message.postPublished.description"),
        });
      } else if (variables.scheduleDate) {
        toast({
          title: t("message.postScheduled"),
          description: t("message.postScheduled.description"),
        });
      } else {
        toast({
          title: t("message.draftSaved"),
          description: t("message.draftSaved.description"),
        });
      }
      
      form.reset();
      setContentLength(0);
    },
    onError: (error) => {
      toast({
        title: t("message.error"),
        description: error.message || "Failed to create post",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData, action: "draft" | "schedule" | "publish") => {
    const submitData = {
      ...data,
      publishNow: action === "publish",
      status: action === "draft" ? "draft" : action === "schedule" ? "scheduled" : "draft",
    };

    if (action === "schedule" && !data.scheduleDate) {
      toast({
        title: t("message.scheduleRequired"),
        description: t("message.scheduleRequired.description"),
        variant: "destructive",
      });
      return;
    }

    if (data.platforms.length === 0) {
      toast({
        title: t("message.platformRequired"), 
        description: t("message.platformRequired.description"),
        variant: "destructive",
      });
      return;
    }

    createPostMutation.mutate(submitData);
  };

  const handleContentChange = (value: string) => {
    setContentLength(value.length);
    form.setValue("content", value);
  };

  const handleApplySuggestion = (suggestion: string) => {
    const currentContent = form.getValues("content");
    const newContent = currentContent ? `${currentContent}\n\n${suggestion}` : suggestion;
    handleContentChange(newContent);
    
    toast({
      title: "Suggestion Applied",
      description: "AI suggestion has been added to your post content.",
    });
  };

  const getContentLengthColor = () => {
    if (contentLength > 250) return "text-red-500";
    if (contentLength > 200) return "text-yellow-500";
    return "text-gray-500";
  };

  return (
    <Card className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-700">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t("dashboard.createPost")}</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">AI Assistant</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
        </div>

        <AiSuggestions onApplySuggestion={handleApplySuggestion} />

        <Form {...form}>
          <form className="space-y-6">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("post.content")}
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Textarea
                        {...field}
                        placeholder={t("post.content.placeholder")}
                        className="h-32 resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        onChange={(e) => {
                          field.onChange(e);
                          setContentLength(e.target.value.length);
                        }}
                      />
                      <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                        <span className={`text-xs ${getContentLengthColor()}`}>
                          {contentLength}/280
                        </span>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="platforms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                    {t("post.platforms")}
                  </FormLabel>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {Object.entries(platformIcons).map(([platform, { icon: Icon, color, name }]) => (
                      <div key={platform} className="relative">
                        <Checkbox
                          id={platform}
                          checked={field.value?.includes(platform)}
                          onCheckedChange={(checked) => {
                            const updatedPlatforms = checked
                              ? [...(field.value || []), platform]
                              : (field.value || []).filter((p) => p !== platform);
                            field.onChange(updatedPlatforms);
                          }}
                          className="peer sr-only"
                        />
                        <label
                          htmlFor={platform}
                          className="flex flex-col items-center p-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 transition-all"
                        >
                          <Icon className={`text-2xl ${color} mb-1`} />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {name}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mediaUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("post.mediaUrl")}
                  </FormLabel>
                  <FormControl>
                    <div className="flex space-x-2">
                      <Input
                        {...field}
                        value={field.value || ""}
                        type="url"
                        placeholder={t("post.mediaUrl.placeholder")}
                        className="flex-1 focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="px-4"
                      >
                        <Upload className="w-4 h-4" />
                      </Button>
                    </div>
                  </FormControl>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Supports images, videos, and GIFs. Max file size: 50MB
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="scheduleDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("post.scheduleDate")}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="datetime-local"
                        value={field.value ? new Date(field.value).toISOString().slice(0, 16) : ""}
                        onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : null)}
                        className="focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="profileKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("post.profileKey")}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          value={field.value || ""}
                          placeholder={t("post.profileKey.placeholder")}
                          className="pr-10 focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <Info className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => onSubmit(form.getValues(), "draft")}
                disabled={createPostMutation.isPending}
              >
                <Save className="w-4 h-4 mr-2" />
                {t("post.saveDraft")}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white"
                onClick={() => onSubmit(form.getValues(), "schedule")}
                disabled={createPostMutation.isPending}
              >
                <Clock className="w-4 h-4 mr-2" />
                {t("post.schedule")}
              </Button>
              <Button
                type="button"
                className="flex-1"
                onClick={() => onSubmit(form.getValues(), "publish")}
                disabled={createPostMutation.isPending}
              >
                <Send className="w-4 h-4 mr-2" />
                {t("post.publishNow")}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
