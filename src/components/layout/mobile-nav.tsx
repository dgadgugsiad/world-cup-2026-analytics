"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/lib/stores/ui-store";
import { useIsMobile } from "@/lib/hooks/use-media-query";
import { Home, Swords, Brain, Trophy, Shield, Coins, Cpu } from "lucide-react";

const mobileItems = [
  { label: "Home", labelZh: "首页", href: "/", icon: Home },
  { label: "Matches", labelZh: "比赛", href: "/matches", icon: Swords },
  { label: "Predict", labelZh: "预测", href: "/predictions", icon: Brain },
  { label: "Betting", labelZh: "赔率", href: "/betting", icon: Coins },
  { label: "Super", labelZh: "超级计算机", href: "/supercomputer", icon: Cpu },
  { label: "Teams", labelZh: "球队", href: "/teams", icon: Shield },
];

export function MobileNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { locale } = useUIStore();

  if (!isMobile) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/90 backdrop-blur-xl safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {mobileItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-lg min-w-0 transition-colors",
                isActive
                  ? "text-emerald-400"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive && "drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]")} />
              <span className="text-[10px] font-medium truncate">
                {locale === "zh" ? item.labelZh : item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
