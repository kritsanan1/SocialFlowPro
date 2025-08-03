import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "th";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    "app.title": "AI Social Manager",
    "nav.dashboard": "Dashboard",
    "nav.posts": "Posts",
    "nav.analytics": "Analytics",
    "nav.team": "Team",
    "nav.settings": "Settings",
    
    // Dashboard
    "dashboard.createPost": "Create New Post",
    "dashboard.recentPosts": "Recent Posts",
    "dashboard.analytics": "Analytics Overview",
    "dashboard.team": "Team Collaboration",
    "dashboard.quickActions": "Quick Actions",
    "dashboard.postsToday": "Posts Today",
    "dashboard.engagement": "Engagement",
    
    // Post Form
    "post.content": "Post Content",
    "post.content.placeholder": "What's happening? Share your thoughts...",
    "post.platforms": "Select Platforms",
    "post.mediaUrl": "Media URL (Optional)",
    "post.mediaUrl.placeholder": "https://example.com/image.jpg",
    "post.scheduleDate": "Schedule Date & Time",
    "post.profileKey": "Profile Key (Optional)",
    "post.profileKey.placeholder": "Enter profile key for multi-user posting",
    "post.saveDraft": "Save as Draft",
    "post.schedule": "Schedule Post",
    "post.publishNow": "Post Now",
    
    // AI Suggestions
    "ai.suggestions": "AI Content Suggestions",
    "ai.suggestions.description": "Based on your previous posts and current trends, here are some content ideas:",
    "ai.suggestions.use": "Use this suggestion",
    
    // Analytics
    "analytics.totalReach": "Total Reach",
    "analytics.engagementRate": "Engagement Rate",
    "analytics.newFollowers": "New Followers",
    "analytics.topPlatform": "Top Platform",
    "analytics.customize": "Customize",
    
    // Team
    "team.invite": "Invite Member",
    "team.noMembers": "No team members yet. Invite colleagues to collaborate!",
    
    // Status
    "status.published": "Published",
    "status.scheduled": "Scheduled",
    "status.draft": "Draft",
    "status.failed": "Failed",
    
    // Messages
    "message.postPublished": "Post Published",
    "message.postPublished.description": "Your post has been published successfully!",
    "message.postScheduled": "Post Scheduled",
    "message.postScheduled.description": "Your post has been scheduled successfully!",
    "message.draftSaved": "Draft Saved",
    "message.draftSaved.description": "Your post has been saved as a draft.",
    "message.error": "Error",
    "message.scheduleRequired": "Schedule Date Required",
    "message.scheduleRequired.description": "Please select a date and time to schedule your post.",
    "message.platformRequired": "Platform Required",
    "message.platformRequired.description": "Please select at least one platform to post to.",
    
    // Quick Actions
    "action.scheduleBulk": "Schedule Bulk Posts",
    "action.scheduleBulk.description": "Upload CSV file",
    "action.exportAnalytics": "Export Analytics",
    "action.exportAnalytics.description": "Download reports",
    "action.connectAccounts": "Connect Accounts",
    "action.connectAccounts.description": "Manage integrations"
  },
  th: {
    // Header
    "app.title": "AI Social Manager",
    "nav.dashboard": "แดชบอร์ด",
    "nav.posts": "โพสต์",
    "nav.analytics": "การวิเคราะห์",
    "nav.team": "ทีม",
    "nav.settings": "การตั้งค่า",
    
    // Dashboard
    "dashboard.createPost": "สร้างโพสต์ใหม่",
    "dashboard.recentPosts": "โพสต์ล่าสุด",
    "dashboard.analytics": "ภาพรวมการวิเคราะห์",
    "dashboard.team": "การทำงานร่วมกันของทีม",
    "dashboard.quickActions": "การดำเนินการด่วน",
    "dashboard.postsToday": "โพสต์วันนี้",
    "dashboard.engagement": "การมีส่วนร่วม",
    
    // Post Form
    "post.content": "เนื้อหาโพสต์",
    "post.content.placeholder": "เกิดอะไรขึ้น? แบ่งปันความคิดของคุณ...",
    "post.platforms": "เลือกแพลตฟอร์ม",
    "post.mediaUrl": "URL สื่อ (ไม่บังคับ)",
    "post.mediaUrl.placeholder": "https://example.com/image.jpg",
    "post.scheduleDate": "วันที่และเวลาที่กำหนด",
    "post.profileKey": "Profile Key (ไม่บังคับ)",
    "post.profileKey.placeholder": "ใส่ profile key สำหรับการโพสต์หลายผู้ใช้",
    "post.saveDraft": "บันทึกเป็นแบบร่าง",
    "post.schedule": "กำหนดการโพสต์",
    "post.publishNow": "โพสต์ตอนนี้",
    
    // AI Suggestions
    "ai.suggestions": "คำแนะนำเนื้อหา AI",
    "ai.suggestions.description": "จากโพสต์ก่อนหน้าและเทรนด์ปัจจุบัน นี่คือไอเดียเนื้อหา:",
    "ai.suggestions.use": "ใช้คำแนะนำนี้",
    
    // Analytics
    "analytics.totalReach": "การเข้าถึงทั้งหมด",
    "analytics.engagementRate": "อัตราการมีส่วนร่วม",
    "analytics.newFollowers": "ผู้ติดตามใหม่",
    "analytics.topPlatform": "แพลตฟอร์มยอดนิยม",
    "analytics.customize": "ปรับแต่ง",
    
    // Team
    "team.invite": "เชิญสมาชิก",
    "team.noMembers": "ยังไม่มีสมาชิกในทีม เชิญเพื่อนร่วมงานมาทำงานร่วมกัน!",
    
    // Status
    "status.published": "เผยแพร่แล้ว",
    "status.scheduled": "กำหนดเวลาแล้ว",
    "status.draft": "แบบร่าง",
    "status.failed": "ล้มเหลว",
    
    // Messages
    "message.postPublished": "เผยแพร่โพสต์แล้ว",
    "message.postPublished.description": "โพสต์ของคุณได้รับการเผยแพร่เรียบร้อยแล้ว!",
    "message.postScheduled": "กำหนดเวลาโพสต์แล้ว",
    "message.postScheduled.description": "โพสต์ของคุณได้รับการกำหนดเวลาเรียบร้อยแล้ว!",
    "message.draftSaved": "บันทึกแบบร่างแล้ว",
    "message.draftSaved.description": "โพสต์ของคุณได้รับการบันทึกเป็นแบบร่างแล้ว",
    "message.error": "ข้อผิดพลาด",
    "message.scheduleRequired": "ต้องระบุวันที่กำหนด",
    "message.scheduleRequired.description": "โปรดเลือกวันที่และเวลาสำหรับกำหนดการโพสต์ของคุณ",
    "message.platformRequired": "ต้องเลือกแพลตฟอร์ม",
    "message.platformRequired.description": "โปรดเลือกอย่างน้อยหนึ่งแพลตฟอร์มเพื่อโพสต์",
    
    // Quick Actions
    "action.scheduleBulk": "กำหนดการโพสต์แบบกลุ่ม",
    "action.scheduleBulk.description": "อัปโหลดไฟล์ CSV",
    "action.exportAnalytics": "ส่งออกการวิเคราะห์",
    "action.exportAnalytics.description": "ดาวน์โหลดรายงาน",
    "action.connectAccounts": "เชื่อมต่อบัญชี",
    "action.connectAccounts.description": "จัดการการผสานรวม"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("language") as Language;
    return stored || "en";
  });

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}