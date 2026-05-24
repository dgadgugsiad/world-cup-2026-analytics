"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";
import { getFlagEmoji } from "@/lib/utils/flags";
import {
  Activity, AlertTriangle, BarChart3, Brain, ChevronDown, Crosshair, Flag,
  Globe, Radar, Shield, Sparkles, Target, Thermometer, Timer, TrendingUp,
  User, Users, Zap, Gauge, Clock,
} from "lucide-react";

// ── Color Palette ──
const colors = {
  cyan: "#00d4ff",
  red: "#e74c3c",
  orange: "#ff6b35",
  green: "#10b981",
  purple: "#8b5cf6",
  yellow: "#f59e0b",
  blue: "#3b82f6",
};

// ── Navigation Tabs ──
const NAV_TABS = ["研究总览", "赛前信息", "过程推演", "风险评级", "赛后复盘"];

// ── Sub-components ──

function CircularGauge({ value, label, sublabel, color, size = 100 }: {
  value: number; label: string; sublabel?: string; color: string; size?: number;
}) {
  const strokeW = 8;
  const r = (size - strokeW) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="drop-shadow-[0_0_12px_rgba(0,212,255,0.15)]">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1a1a2e" strokeWidth={strokeW} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color}
          strokeWidth={strokeW} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-all duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
      </svg>
      <span className="text-xl font-bold" style={{ color }}>{value}%</span>
      <span className="text-xs text-muted-foreground">{label}</span>
      {sublabel && <span className="text-[10px] text-muted-foreground/60">{sublabel}</span>}
    </div>
  );
}

function SectionHeader({ id, title }: { id: string; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#1a1a2e]">
      <span className="text-[10px] font-mono text-[#ff6b35]">{id}</span>
      <span className="text-sm font-bold text-[#eaeaea]">{title}</span>
    </div>
  );
}

function MiniBar({ label, value, color, max = 100 }: {
  label: string; value: number; color: string; max?: number;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 text-muted-foreground truncate">{label}</span>
      <div className="flex-1 h-1.5 bg-[#1a1a2e] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(value / max) * 100}%`, backgroundColor: color }} />
      </div>
      <span className="w-8 text-right tabular-nums text-muted-foreground">{value}</span>
    </div>
  );
}

function PlayerCard({ name, number, role, stat, statLabel, tag, tagColor }: {
  name: string; number: string; role: string; stat: string; statLabel: string; tag: string; tagColor: string;
}) {
  return (
    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#0d0d1a] border border-[#1a1a2e] hover:border-[#00d4ff]/20 transition-all">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border border-[#2a2a3e] flex items-center justify-center text-lg font-bold text-muted-foreground">
        {number}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{name}</div>
        <div className="text-[10px] text-muted-foreground">{role}</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-bold tabular-nums" style={{ color: tagColor }}>{stat}</div>
        <div className="text-[10px] text-muted-foreground">{statLabel}</div>
      </div>
      <Badge variant="outline" className="text-[9px] px-1 py-0" style={{ borderColor: tagColor, color: tagColor }}>
        {tag}
      </Badge>
    </div>
  );
}

function ScoreScenario({ home, away, prob, isHighlighted }: {
  home: number; away: number; prob: number; isHighlighted?: boolean;
}) {
  return (
    <div className={cn(
      "flex items-center justify-between p-2 rounded-lg border transition-all",
      isHighlighted ? "border-[#00d4ff]/30 bg-[#00d4ff]/5" : "border-[#1a1a2e] bg-[#0d0d1a]"
    )}>
      <span className="text-sm font-mono font-bold">{home}-{away}</span>
      <div className="flex items-center gap-2">
        <div className="w-16 h-1 bg-[#1a1a2e] rounded-full overflow-hidden">
          <div className="h-full bg-[#00d4ff] rounded-full" style={{ width: `${prob}%` }} />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground w-8 text-right">{prob}%</span>
      </div>
    </div>
  );
}

// ── Main Page Component ──

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState("研究总览");

  return (
    <div className="min-h-screen bg-[#06060e] text-[#eaeaea]">
      {/* ═══ Top Navigation Bar ═══ */}
      <header className="sticky top-0 z-50 border-b border-[#1a1a2e] bg-[#06060e]/90 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between h-12 px-4">
          {/* Left */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-wider">
              <span className="text-[#00d4ff]">M19</span>
              <span className="text-muted-foreground ml-1.5 text-xs">足球赛事研究引擎</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#ff6b35]/10 text-[#ff6b35] border border-[#ff6b35]/20">
              T-12h 最新分析
            </span>
          </div>

          {/* Center Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-3 py-1.5 rounded text-xs font-medium transition-colors",
                  activeTab === tab
                    ? "bg-[#00d4ff]/10 text-[#00d4ff]"
                    : "text-muted-foreground hover:text-[#eaeaea]"
                )}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-[9px] border-[#10b981]/30 text-[#10b981]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] mr-1 inline-block" />
              DATA READY
            </Badge>
            <span className="text-[10px] text-muted-foreground">T-12h</span>
            <span className="text-[10px] text-muted-foreground hover:text-[#eaeaea] cursor-pointer">中</span>
            <span className="text-xs font-bold tracking-wider text-muted-foreground">
              黑洞<span className="text-[#ff6b35]">体育数据</span>
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto p-4 space-y-4">
        {/* ═══ Match Title Section ═══ */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-8 md:gap-16">
            {/* Home */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl">{getFlagEmoji("DE")}</span>
              <span className="text-lg font-bold">弗赖堡</span>
              <span className="text-[10px] text-muted-foreground">Freiburg</span>
            </div>

            {/* VS */}
            <div className="flex flex-col items-center gap-1">
              <Badge variant="outline" className="text-[10px] border-[#ff6b35]/30 text-[#ff6b35] px-3 py-1">
                2026-05-21
              </Badge>
              <span className="text-4xl font-black tracking-widest text-muted-foreground/30">VS</span>
              <div className="flex gap-2 text-[10px] text-muted-foreground">
                <span>欧协联</span>
                <span>·</span>
                <span>决赛</span>
              </div>
            </div>

            {/* Away */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl">{getFlagEmoji("GB")}</span>
              <span className="text-lg font-bold">阿斯顿维拉</span>
              <span className="text-[10px] text-muted-foreground">Aston Villa</span>
            </div>
          </div>

          {/* Sub info */}
          <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-muted-foreground">
            <span>德甲 #6</span><span>·</span>
            <span>英超 #7</span><span>·</span>
            <span>华沙国家体育场</span><span>·</span>
            <span className="text-[#00d4ff]">中立场地</span>
          </div>
        </div>

        {/* ═══ Core Conclusion Card ═══ */}
        <Card className="border-[#1a1a2e] bg-gradient-to-r from-[#0d0d1a] via-[#0d0d1a] to-[#ff6b35]/5 max-w-2xl mx-auto">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#ff6b35]/10 shrink-0">
                <Brain className="w-5 h-5 text-[#ff6b35]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono text-[#ff6b35]">M19 研究结论</span>
                </div>
                <p className="text-base font-bold">让球共识缺失，暂不介入</p>
                <p className="text-xs text-muted-foreground mt-1">
                  模型评级: C+ · 风险等级: R3 · 总进球建议: Under 2.5
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20 text-[10px]">C+</Badge>
                <Badge className="bg-[#ff6b35]/10 text-[#ff6b35] border-[#ff6b35]/20 text-[10px]">R3</Badge>
                <Badge className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20 text-[10px]">U2.5</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ═══ Main 3-Column Grid ═══ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* ═══ LEFT COLUMN ═══ */}
          <div className="space-y-4">
            {/* 01: Model Probability */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="01" title="模型倾向占比" />
                <div className="flex justify-center gap-6 py-2">
                  <CircularGauge value={26} label="主队" sublabel="弗赖堡" color={colors.cyan} size={90} />
                  <CircularGauge value={39} label="平局" sublabel="Draw" color={colors.purple} size={90} />
                  <CircularGauge value={35} label="客队" sublabel="维拉" color={colors.orange} size={90} />
                </div>
              </CardContent>
            </Card>

            {/* 02: xG / Quality Radar */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="02" title="xG / 机会质量" />
                <div className="space-y-3">
                  <MiniBar label="预期进球 xG" value={0.9} color={colors.cyan} max={3} />
                  <MiniBar label="射正" value={3} color={colors.green} max={8} />
                  <MiniBar label="控球率" value={44} color={colors.blue} />
                  <MiniBar label="角球" value={4} color={colors.purple} max={10} />
                  <MiniBar label="禁区内触球" value={12} color={colors.yellow} max={25} />
                  <MiniBar label="威胁传球" value={7} color={colors.orange} max={15} />
                </div>
                <div className="mt-3 pt-3 border-t border-[#1a1a2e]">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>弗赖堡 xG: 0.9</span>
                    <span>维拉 xG: 1.2</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ═══ CENTER COLUMN ═══ */}
          <div className="space-y-4">
            {/* 03: Market Heat */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="03" title="市场热度与预期" />
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: "主胜", val: "3.10", chg: "+0.05", up: true },
                    { label: "平局", val: "3.40", chg: "-0.02", up: false },
                    { label: "客胜", val: "2.30", chg: "-0.08", up: false },
                  ].map((o) => (
                    <div key={o.label} className="p-2 rounded-lg bg-[#0a0a14] border border-[#1a1a2e]">
                      <div className="text-[10px] text-muted-foreground">{o.label}</div>
                      <div className="text-lg font-bold tabular-nums">{o.val}</div>
                      <div className={cn("text-[10px]", o.up ? "text-[#e74c3c]" : "text-[#10b981]")}>
                        {o.chg}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-[#1a1a2e]">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-muted-foreground">市场热度指数</span>
                    <span className="text-[#ff6b35]">42/100 · 偏低</span>
                  </div>
                  <div className="mt-1 h-1.5 bg-[#1a1a2e] rounded-full overflow-hidden">
                    <div className="h-full w-[42%] bg-gradient-to-r from-[#10b981] via-[#f59e0b] to-[#e74c3c] rounded-full" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 04: Risk Rating */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="04" title="输入状态 / 风险评级" />
                <div className="space-y-2">
                  {[
                    { label: "阵容完整度", val: 75, color: colors.green },
                    { label: "模型评级", val: 62, color: colors.yellow },
                    { label: "数据置信度", val: 58, color: colors.orange },
                    { label: "市场共识度", val: 40, color: colors.red },
                  ].map((r) => (
                    <MiniBar key={r.label} label={r.label} value={r.val} color={r.color} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 05: Match Timeline */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="05" title="比赛过程推演" />
                <div className="space-y-3">
                  {[
                    { time: "0-15'", event: "双方试探，维拉控球占优", icon: <Clock className="w-3 h-3" />, color: colors.blue },
                    { time: "15-30'", event: "弗赖堡高位逼抢制造威胁", icon: <Zap className="w-3 h-3" />, color: colors.yellow },
                    { time: "30-HT'", event: "节奏放缓，中场绞杀", icon: <Shield className="w-3 h-3" />, color: colors.purple },
                    { time: "45-60'", event: "维拉边路突破窗口期", icon: <TrendingUp className="w-3 h-3" />, color: colors.orange },
                    { time: "60-75'", event: "体能下降，换人调整关键", icon: <Users className="w-3 h-3" />, color: colors.red },
                    { time: "75-FT'", event: "定位球决定胜负概率高", icon: <Crosshair className="w-3 h-3" />, color: colors.cyan },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs">
                      <span className="font-mono text-[10px] w-14 shrink-0" style={{ color: item.color }}>{item.time}</span>
                      <span className="w-4 shrink-0 mt-0.5" style={{ color: item.color }}>{item.icon}</span>
                      <span className="text-muted-foreground">{item.event}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 06: Breakthrough Window */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="06" title="破局窗口" />
                <div className="space-y-2">
                  {[
                    { label: "定位球 (弗赖堡)", val: 28, color: colors.cyan },
                    { label: "边路传中 (维拉)", val: 24, color: colors.orange },
                    { label: "反击转换", val: 18, color: colors.purple },
                    { label: "个人能力", val: 15, color: colors.yellow },
                    { label: "对方失误", val: 15, color: colors.red },
                  ].map((w, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className="w-24 text-muted-foreground truncate">{w.label}</span>
                      <div className="flex-1 h-1.5 bg-[#1a1a2e] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${w.val}%`, backgroundColor: w.color }} />
                      </div>
                      <span className="w-8 text-right tabular-nums" style={{ color: w.color }}>{w.val}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 07: Key Advantages */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="07" title="关键优势 — 弗赖堡" />
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span className="text-[#10b981] mt-0.5">+</span>
                    <span>高位压迫效率德甲前 3，PPDA 8.2</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#10b981] mt-0.5">+</span>
                    <span>定位球进攻成功率 18.5%，明显优于维拉防守</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#10b981] mt-0.5">+</span>
                    <span>决赛经验更丰富，抗压能力更强</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#1a1a2e]">
                  <SectionHeader id="08" title="风险隐患 — 维拉" />
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <span className="text-[#e74c3c] mt-0.5">-</span>
                      <span>沃特金斯速度对弗赖堡防线构成致命威胁</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#e74c3c] mt-0.5">-</span>
                      <span>中场创造力（麦金+蒂勒曼斯）远超对手</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 09: Match Background */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="09" title="赛事背景" />
                <div className="text-xs text-muted-foreground space-y-2">
                  <p>欧协联决赛。弗赖堡首次进入欧战决赛，维拉时隔多年重返欧洲决赛舞台。</p>
                  <p>两队此前无正式比赛交锋记录。中立场地华沙国家体育场，容量 58,580。</p>
                  <div className="flex gap-4 mt-2 pt-2 border-t border-[#1a1a2e]">
                    <div><span className="text-muted-foreground">弗赖堡欧战: </span><span className="text-[#00d4ff]">8W 3D 4L</span></div>
                    <div><span className="text-muted-foreground">维拉欧战: </span><span className="text-[#ff6b35]">9W 2D 3L</span></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ═══ RIGHT COLUMN ═══ */}
          <div className="space-y-4">
            {/* 11: Key Players */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="11" title="关键球员 / X因素" />
                <div className="space-y-2">
                  <PlayerCard name="V. Grifo" number="32" role="左边锋 · 弗赖堡" stat="9⚽ 7🅰" statLabel="本赛季" tag="定位球专家" tagColor={colors.cyan} />
                  <PlayerCard name="M. Gregoritsch" number="38" role="中锋 · 弗赖堡" stat="12⚽" statLabel="头球得分" tag="空中威胁" tagColor={colors.cyan} />
                  <PlayerCard name="O. Watkins" number="11" role="中锋 · 维拉" stat="15⚽ 8🅰" statLabel="本赛季" tag="速度型" tagColor={colors.orange} />
                  <PlayerCard name="J. McGinn" number="7" role="中场 · 维拉" stat="5⚽ 6🅰" statLabel="关键传球" tag="创造力" tagColor={colors.orange} />
                  <PlayerCard name="Y. Tielemans" number="8" role="中场 · 维拉" stat="91%" statLabel="传球成功率" tag="节拍器" tagColor={colors.yellow} />
                </div>
              </CardContent>
            </Card>

            {/* 12: Scenario Simulation */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="12" title="场景模拟" />
                <div className="space-y-2">
                  <ScoreScenario home={0} away={0} prob={16} />
                  <ScoreScenario home={0} away={1} prob={14} />
                  <ScoreScenario home={1} away={1} prob={18} isHighlighted />
                  <ScoreScenario home={0} away={2} prob={10} />
                  <ScoreScenario home={1} away={0} prob={12} />
                  <ScoreScenario home={1} away={2} prob={8} />
                  <ScoreScenario home={2} away={1} prob={7} />
                  <ScoreScenario home={2} away={2} prob={5} />
                </div>
                <div className="mt-3 pt-3 border-t border-[#1a1a2e] text-center">
                  <span className="text-[10px] text-muted-foreground">
                    最可能比分: <span className="text-[#00d4ff] font-bold">1-1</span> · 概率 18%
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Pitch visualization placeholder */}
            <Card className="border-[#1a1a2e] bg-[#0d0d1a]/80">
              <CardContent className="p-4">
                <SectionHeader id="10" title="阵容与空间观察" />
                <div className="relative aspect-[3/4] bg-gradient-to-b from-[#0f1923] to-[#0a0f14] rounded-lg border border-[#1a2a1a] flex items-center justify-center">
                  {/* Pitch markings */}
                  <div className="absolute inset-2 border border-[#1a3a1a]/40 rounded-sm">
                    <div className="absolute top-1/2 left-2 right-2 border-t border-[#1a3a1a]/30" />
                    <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 border border-[#1a3a1a]/20 rounded-full" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-[#1a3a1a]/30" />
                  </div>
                  {/* Heat spots */}
                  <div className="absolute top-[30%] left-[20%] w-12 h-8 rounded-full bg-[#00d4ff]/10 blur-xl" />
                  <div className="absolute top-[45%] left-[40%] w-16 h-10 rounded-full bg-[#ff6b35]/10 blur-xl" />
                  <div className="absolute top-[70%] right-[25%] w-10 h-8 rounded-full bg-[#e74c3c]/10 blur-xl" />
                  {/* Labels */}
                  <div className="absolute top-[20%] left-[10%] text-[9px] text-[#00d4ff]/60">主队低位</div>
                  <div className="absolute top-[60%] right-[8%] text-[9px] text-[#ff6b35]/60">客队边路压迫</div>
                  <div className="absolute top-[85%] left-[35%] text-[9px] text-muted-foreground/40">传球线路 → 热区</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ═══ Bottom TAKEAWAY Bar ═══ */}
        <Card className="border-[#1a1a2e] bg-gradient-to-r from-[#0d0d1a] via-[#1a1a2e]/50 to-[#0d0d1a]">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#ff6b35] tracking-wider">TAKEAWAY</span>
                <p className="text-sm font-medium">
                  让球方向分歧显著，模型倾向平局。建议观望，重点关注 <span className="text-[#00d4ff]">Under 2.5</span> 机会。
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground/60">
                <span>M19 Research Engine v2.4</span>
                <span>|</span>
                <span>数据仅供分析参考，不构成投注建议</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
