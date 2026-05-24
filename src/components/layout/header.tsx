"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { navigationItems } from "@/config/site";
import { Menu, X, Search, Bell, Trophy } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { useNotificationsStore } from "@/lib/stores/notifications-store";
import { useIsMobile } from "@/lib/hooks/use-media-query";

const iconMap: Record<string, React.ReactNode> = {
  Home: <Trophy className="w-4 h-4" />,
  Swords: <Trophy className="w-4 h-4" />,
  Brain: <Trophy className="w-4 h-4" />,
  Trophy: <Trophy className="w-4 h-4" />,
  Shield: <Trophy className="w-4 h-4" />,
};

export function Header() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { locale, setLocale, toggleSearch } = useUIStore();
  const { unreadCount } = useNotificationsStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Trophy className="w-6 h-6 text-emerald-400" />
          <span className="font-bold text-base hidden sm:inline">
            <span className="text-gradient">WC2026</span>
            <span className="text-muted-foreground ml-1.5 text-xs">Analytics</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        {!isMobile && (
          <nav className="flex items-center gap-1 mx-4">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {locale === "zh" ? item.labelZh : item.label}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right side */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSearch}
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-emerald-500 text-black text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === "en" ? "zh" : "en")}
            className="text-xs font-mono"
          >
            {locale === "en" ? "中" : "EN"}
          </Button>

          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {isMobile && mobileMenuOpen && (
        <nav className="border-t border-border bg-background/95 backdrop-blur-xl p-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {locale === "zh" ? item.labelZh : item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
