import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Lock, Brain, Target, ShieldAlert, Award, Sparkles, BookOpen, Layers } from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { useCompanySkills } from "@/lib/companyApi";

import { CompanyLogo } from "@/components/CompanyLogo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardSkill } from "@/lib/companyData";

export const Route = createFileRoute("/company/skills")({
  component: SkillIntelligence,
});

const BLOOM_META: Record<DashboardSkill["bloom"], { label: string; color: string; tint: string }> =
  {
    CU: {
      label: "Understand",
      color: "bg-blue-500",
      tint: "bg-blue-500/5 text-blue-500 border-blue-500/20",
    },
    AP: {
      label: "Apply",
      color: "bg-emerald-500",
      tint: "bg-emerald-500/5 text-emerald-500 border-emerald-500/20",
    },
    AS: {
      label: "Analyze",
      color: "bg-amber-500",
      tint: "bg-amber-500/5 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    EV: { 
      label: "Evaluate", 
      color: "bg-rose-500", 
      tint: "bg-rose-500/5 text-rose-500 border-rose-500/20" 
    },
    CR: {
      label: "Create",
      color: "bg-purple-500",
      tint: "bg-purple-500/5 text-purple-500 border-purple-500/20",
    },
  };

const CRIT_META: Record<DashboardSkill["criticality"], string> = {
  Critical: "border-rose-500/20 bg-rose-500/5 text-rose-500 font-semibold",
  Important: "border-amber-500/20 bg-amber-500/5 text-amber-600 dark:text-amber-400 font-medium",
  Baseline: "border-emerald-500/20 bg-emerald-500/5 text-emerald-500 font-medium",
};

function SkillCard({ skill, topics }: { skill: DashboardSkill; topics: string[] }) {
  const [open, setOpen] = useState(false);
  const bloom = BLOOM_META[skill.bloom];

  return (
    <Card className="border border-border/60 bg-card hover:border-border hover:shadow-md transition-all duration-200 group overflow-hidden">
      <CardHeader className="pb-4 px-5 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <CardTitle className="font-bold tracking-tight text-base text-foreground group-hover:text-primary transition-colors">
              {skill.name}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${bloom.tint}`}
              >
                {skill.bloom} · {bloom.label}
              </span>
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-wider ${CRIT_META[skill.criticality]}`}
              >
                {skill.criticality}
              </span>
            </div>
          </div>
          <div className="text-right shrink-0 bg-secondary/30 border border-border/50 rounded-lg px-2.5 py-1 min-w-[54px]">
            <div className="font-mono text-xl font-black text-foreground tracking-tighter leading-none">
              {skill.requiredLevel}
            </div>
            <div className="text-[9px] font-bold text-muted-foreground/80 tracking-widest uppercase mt-0.5">LVL</div>
          </div>
        </div>

        {/* Micro Gauge Indicator */}
        <div className="mt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted shadow-inner relative">
            <div
              className={`h-full ${bloom.color} rounded-full transition-all duration-500 ease-out`}
              style={{ width: `${(skill.requiredLevel / 10) * 100}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[9px] text-muted-foreground/60 font-mono mt-1">
            <span>BASE</span>
            <span>TARGET PROFILE SCOPE</span>
            <span>MAX</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 px-5 pb-5">
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold tracking-tight transition-all ${
            open 
              ? "bg-foreground text-background border-foreground shadow-sm" 
              : "border-border bg-muted/40 text-foreground hover:bg-muted hover:border-border"
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 opacity-80" />
            10-Level Operational Competency Matrix
          </span>
          {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        {open && (
          <ol className="mt-2.5 space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
            {topics.length === 0 ? (
              <li className="text-[11px] text-muted-foreground bg-muted/20 border border-dashed rounded-lg p-3 text-center">
                No custom curriculum nodes found for this cluster block.
              </li>
            ) : (
              topics.map((topic, i) => {
                const level = i + 1;
                const locked = level > skill.requiredLevel;
                return (
                  <li
                    key={i}
                    className={`flex items-start gap-3 rounded-md border px-3 py-2 text-xs transition-colors ${
                      locked
                        ? "border-dashed border-border/50 bg-muted/15 text-muted-foreground/60"
                        : "border-border/60 bg-card text-foreground font-medium shadow-2xs"
                    }`}
                  >
                    <span className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded font-mono text-[9px] font-bold ${
                      locked ? "bg-muted text-muted-foreground/50" : "bg-primary text-primary-foreground"
                    }`}>
                      {level}
                    </span>
                    <span className="flex-1 leading-relaxed">{topic}</span>
                    {locked && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-tight text-muted-foreground/40 italic bg-muted/50 px-1.5 py-0.5 rounded border border-border/30">
                        <Lock className="h-2.5 w-2.5" /> Out of Scope
                      </span>
                    )}
                  </li>
                );
              })
            )}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}

function SkillIntelligence() {
  const { profile, skills, selected } = useCompany();
  const topicsQuery = useCompanySkills(selected?.companyId);

  // Advanced Competency Analytics Computations
  const analytics = useMemo(() => {
    if (!skills.length) return { avgLevel: 0, criticalCount: 0, maxSkill: null, complexityScore: "Baseline" };
    
    let totalLevel = 0;
    let criticals = 0;
    let highest: DashboardSkill | null = null;

    skills.forEach((s) => {
      totalLevel += s.requiredLevel;
      if (s.criticality === "Critical") criticals++;
      if (!highest || s.requiredLevel > highest.requiredLevel) {
        highest = s;
      }
    });

    const avgLevel = Number((totalLevel / skills.length).toFixed(1));
    
    let complexityScore = "Core Baseline";
    if (avgLevel > 7 || criticals > 3) complexityScore = "High Intensity Command";
    else if (avgLevel > 5) complexityScore = "Intermediate Operational";

    return { avgLevel, criticalCount: criticals, maxSkill: highest, complexityScore };
  }, [skills]);

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center p-24 text-center border border-dashed border-border rounded-xl bg-card m-6">
        <Brain className="h-5 w-5 text-muted-foreground animate-spin mb-2" />
        <p className="text-sm font-medium tracking-tight text-foreground">Assembling skill taxonomy framework...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-8 antialiased selection:bg-primary/10">
      
      {/* Enterprise Anchor Row Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="bg-card p-1 border border-border rounded-xl shadow-xs">
            <CompanyLogo
              name={profile.name}
              websiteUrl={profile.website_url}
              fallbackUrl={profile.logo_url}
              size={48}
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              <span>Talent Alignment Index</span>
            </div>
            <h1 className="font-heading text-xl sm:text-2xl font-black tracking-tight text-foreground mt-0.5">
              {profile.short_name || profile.name} Skill Intelligence Matrix
            </h1>
          </div>
        </div>
      </div>

      {/* Modern Executive Analytics Dashboard Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-card border border-border/70 rounded-xl p-4 flex flex-col justify-between shadow-xs hover:border-border transition-all">
          <div className="flex justify-between items-start text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Monitored Clusters</span>
            <BookOpen className="h-4 w-4 text-primary/70" />
          </div>
          <div className="mt-3">
            <div className="font-mono text-3xl font-extrabold tracking-tight text-foreground">
              {skills.length}
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-1">Unique competency sectors mapped</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-card border border-border/70 rounded-xl p-4 flex flex-col justify-between shadow-xs hover:border-border transition-all">
          <div className="flex justify-between items-start text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Mean Rigor Level</span>
            <Target className="h-4 w-4 text-emerald-500/70" />
          </div>
          <div className="mt-3">
            <div className="font-mono text-3xl font-extrabold tracking-tight text-foreground">
              {analytics.avgLevel} <span className="text-xs text-muted-foreground font-normal">/10</span>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-1">Average mandatory proficiency depth</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-card border border-border/70 rounded-xl p-4 flex flex-col justify-between shadow-xs hover:border-border transition-all">
          <div className="flex justify-between items-start text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Critical Core Overlays</span>
            <ShieldAlert className="h-4 w-4 text-rose-500/70" />
          </div>
          <div className="mt-3">
            <div className="font-mono text-3xl font-extrabold tracking-tight text-rose-500">
              {analytics.criticalCount}
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-1">Non-negotiable pipeline metrics</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-gradient-to-br from-primary/[0.01] to-primary/[0.04] border border-primary/10 rounded-xl p-4 flex flex-col justify-between shadow-2xs">
          <div className="flex justify-between items-start text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Architecture Rigor</span>
            <Award className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-3">
            <div className="text-base font-bold tracking-tight text-foreground truncate">
              {analytics.complexityScore}
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-1">Calculated operational intensity tier</p>
          </div>
        </div>

      </div>

      {/* Meta Legend Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-muted/30 border border-border/60 rounded-xl p-4">
        <div className="lg:col-span-7 space-y-2">
          <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">Bloom Evaluation Index</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {(Object.keys(BLOOM_META) as DashboardSkill["bloom"][]).map((k) => (
              <div
                key={k}
                className={`rounded-lg border px-2.5 py-1.5 text-center transition-all shadow-2xs ${BLOOM_META[k].tint}`}
              >
                <div className="font-mono font-bold text-xs">{k}</div>
                <div className="text-[9px] font-semibold tracking-tight opacity-90 mt-0.5 truncate">{BLOOM_META[k].label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2 lg:border-l lg:border-border/60 lg:pl-4">
          <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">Criticality Filter Reference</h3>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(CRIT_META) as DashboardSkill["criticality"][]).map((k) => (
              <div
                key={k}
                className={`rounded-lg border px-2.5 py-1.5 text-center text-[11px] transition-all shadow-2xs ${CRIT_META[k]}`}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Main Workspace Container Block */}
      <div className="space-y-4">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase">Individual Skill Directives</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Granular curriculum targets broken down by required execution level layers.</p>
        </div>

        {topicsQuery.isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed rounded-xl bg-card">
            <Layers className="h-5 w-5 text-muted-foreground animate-spin mb-2" />
            <span className="text-xs text-muted-foreground font-medium">Compiling instructional taxonomy maps...</span>
          </div>
        ) : topicsQuery.isError ? (
          <div className="rounded-xl border border-dashed border-destructive/20 bg-destructive/5 p-8 text-center text-xs text-destructive font-medium">
            Error linking to operational skill catalog data streams.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((s) => (
              <SkillCard
                key={s.id}
                skill={s}
                topics={topicsQuery.data?.topicsBySkillId[s.id] ?? []}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}