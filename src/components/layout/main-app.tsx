"use client";

import { useAppStore } from "@/stores/app-store";
import { Sidebar, MobileBottomBar } from "./sidebar";
import { ChatList } from "@/components/chat/chat-list";
import { ChatView } from "@/components/chat/chat-view";
import { StoriesBar } from "@/components/chat/stories-bar";
import { CommunityView } from "@/components/community/community-view";
import { WatchPartyView } from "@/components/watch-party/watch-party-view";
import { GamificationView } from "@/components/gamification/gamification-view";
import { SocialFeed } from "@/components/social/social-feed";
import { CallsView } from "@/components/calls/calls-view";
import { NotificationsView } from "./notifications-view";
import { SettingsView } from "./settings-view";
import { ExploreView } from "./explore-view";
import { cn } from "@/lib/utils";

export function MainApp() {
  const { activeView, activeChatId } = useAppStore();

  const renderContent = () => {
    switch (activeView) {
      case "chat":
        return (
          <div className="flex h-full">
            <div
              className={cn(
                "w-full md:w-80 border-r border-border flex-shrink-0 flex flex-col",
                activeChatId ? "hidden md:flex" : "flex"
              )}
            >
              <StoriesBar />
              <div className="flex-1 overflow-hidden">
                <ChatList />
              </div>
            </div>
            <div className={cn("flex-1", !activeChatId ? "hidden md:flex" : "flex")}>
              <ChatView />
            </div>
          </div>
        );
      case "communities":
        return <CommunityView />;
      case "watch-party":
        return <WatchPartyView />;
      case "gamification":
        return <GamificationView />;
      case "social":
        return <SocialFeed />;
      case "calls":
        return <CallsView />;
      case "notifications":
        return <NotificationsView />;
      case "settings":
        return <SettingsView />;
      case "explore":
        return <ExploreView />;
      default:
        return <ChatView />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden pb-14 md:pb-0">
        {renderContent()}
      </main>
      <MobileBottomBar />
    </div>
  );
}
