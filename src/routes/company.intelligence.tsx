import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { buildIntelligenceSections, type FieldDef } from "@/data/intelligenceData";
import { isNullish, splitItems, asString } from "@/lib/companyData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  BarChart3, 
  Layers, 
  Activity, 
  Sparkles, 
  Compass, 
  AlertCircle,
  TrendingUp
} from "lucide-react";

export const Route = createFileRoute("/company/intelligence")({
  component: CompanyIntelligence,
});

function NotAvailable() {
  return (
    <span className="inline-flex items-center text-xs text-muted-foreground/50 font-normal italic">
      — Empty Register
    </span>
  );
}

function renderValue(raw: unknown, field: FieldDef) {
  if (isNullish(raw)) return <NotAvailable />;
  const s = asString(raw);
  const type = field.type ?? "auto";

  if (type === "url" || /^https?:\/\//i.test(s)) {
    return (
      <a
        href={s}
        target="_blank"
        rel="noreferrer"
        className="text-xs sm:text-sm text-primary underline-offset-4 hover:underline font-medium break-all decoration-primary/40 hover:decoration-primary"
      >
        {s}
      </a>
    );
  }
  if (type === "video") {
    return (
      <a 
        href={s} 
        target="_blank" 
        rel="noreferrer" 
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-500 hover:text-emerald-400 transition-colors"
      >
        <span className="text-[10px] tracking-wider bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded uppercase font-bold">Video</span>
        <span>Watch Stream</span>
      </a>
    );
  }
  if (type === "rating") {
    return (
      <div className="inline-flex items-center gap-2">
        <span className="font-mono font-bold text-foreground text-sm tracking-tight bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
          {s}
        </span>
      </div>
    );
  }
  if (type === "list" || /[;\n•]/.test(s) || (type === "auto" && s.split(",").length > 3)) {
    const items = splitItems(s).length ? splitItems(s) : s.split(",").map((x) => x.trim());
    return (
      <div className="flex flex-wrap gap-1.5">
        {items.map((it, i) => (
          <span
            key={i}
            className="inline-flex items-center rounded-md border border-border/80 bg-muted/60 px-2 py-0.5 text-xs font-medium text-muted-foreground tracking-tight hover:text-foreground hover:bg-muted transition-colors"
          >
            {it}
          </span>
        ))}
      </div>
    );
  }
  if (type === "paragraph" || s.length > 120) {
    return <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal whitespace-pre-line max-w-2xl">{s}</p>;
  }
  return <span className="text-xs sm:text-sm text-foreground font-medium tracking-tight">{s}</span>;
}

function FieldRow({ field, value }: { field: FieldDef; value: unknown }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 py-3 border-b border-border/40 last:border-0 hover:bg-muted/10 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-md transition-colors">
      <div className="sm:col-span-4 text-xs font-semibold tracking-tight text-muted-foreground self-start pt-0.5 uppercase text-[10px]">
        {field.label}
      </div>
      <div className="sm:col-span-8 flex items-center min-w-0">
        {renderValue(value, field)}
      </div>
    </div>
  );
}

function CompanyIntelligence() {
  const { profile } = useCompany();
  const sections = useMemo(() => buildIntelligenceSections(profile ?? undefined), [profile]);
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const isScrollingRef = useRef(false);

  // Compute Platform Metrics
  const summaryMetrics = useMemo(() => {
    if (!profile || !sections.length) return { score: 0, totalFields: 0, filledFields: 0, highestSec: "", lowestSec: "" };
    
    let total = 0;
    let filled = 0;
    let maxPct = -1;
    let minPct = 101;
    let strongTitle = "";
    let weakTitle = "";

    sections.forEach((sec) => {
      const secTotal = sec.fields.length;
      const secFilled = sec.fields.filter(
        (f) => !isNullish((profile as Record<string, unknown>)[f.key])
      ).length;

      total += secTotal;
      filled += secFilled;

      const pct = secTotal > 0 ? (secFilled / secTotal) * 100 : 0;
      if (pct > maxPct) { maxPct = pct; strongTitle = sec.title; }
      if (pct < minPct) { minPct = pct; weakTitle = sec.title; }
    });

    const score = total > 0 ? Math.round((filled / total) * 100) : 0;
    return { score, totalFields: total, filledFields: filled, highestSec: strongTitle, lowestSec: weakTitle };
  }, [profile, sections]);

  useEffect(() => {
    const onScroll = () => {
      if (isScrollingRef.current) return;
      let current = 0;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < 240) current = i;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tabsEl = tabsRef.current;
    const tabEl = tabsEl?.querySelector<HTMLButtonElement>(`[data-tab="${active}"]`);
    if (tabsEl && tabEl) {
      tabsEl.scrollTo({
        left: tabEl.offsetLeft - tabsEl.clientWidth / 2 + tabEl.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  const scrollToSection = (idx: number) => {
    const el = sectionRefs.current[idx];
    if (!el) return;
    isScrollingRef.current = true;
    setActive(idx);
    window.scrollTo({ top: el.offsetTop - 220, behavior: "smooth" });
    window.setTimeout(() => {
      isScrollingRef.current = false;
    }, 700);
  };

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center p-24 text-center border border-dashed border-border rounded-xl bg-card/50 m-6">
        <Activity className="h-6 w-6 text-muted-foreground animate-spin mb-3" />
        <p className="text-sm font-medium tracking-tight text-foreground">Synchronizing Intelligence Streams...</p>
        <p className="text-xs text-muted-foreground mt-0.5">Fetching localized placement parameters.</p>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen selection:bg-primary/10 antialiased">
      
      {/* Executive Summary Infrastructure Section */}
      <div className="border-b border-border/60 bg-gradient-to-b from-muted/30 to-background px-4 sm:px-6 py-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-3">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Executive Dossier Synopsis</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Primary Scoring Block */}
            <div className="md:col-span-4 bg-card border border-border rounded-xl p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:border-border/80 transition-all">
              <div className="absolute top-0 right-0 p-3 text-muted-foreground/10 pointer-events-none group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-24 w-24 stroke-[1]" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase block">Intelligence Rating</span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-extrabold font-mono tracking-tighter text-foreground">{summaryMetrics.score}</span>
                  <span className="text-xs text-muted-foreground font-mono">/100</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${summaryMetrics.score}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 flex items-center gap-1 font-medium">
                  <BarChart3 className="h-3 w-3 text-emerald-500" />
                  <span>Coverage: {summaryMetrics.filledFields} of {summaryMetrics.totalFields} parameters populated</span>
                </p>
              </div>
            </div>

            {/* Quick Insights Matrix */}
            <div className="md:col-span-5 bg-card border border-border rounded-xl p-4 flex flex-col justify-between shadow-sm hover:border-border/80 transition-all">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase block">Analytical Indicators</span>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-muted-foreground/70" />
                      Total Context Modules:
                    </span>
                    <span className="font-mono font-bold text-foreground">{sections.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-500/70" />
                      Highest Integrity Cluster:
                    </span>
                    <span className="font-medium text-foreground max-w-[160px] truncate text-right">{summaryMetrics.highestSec || "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-500/70" />
                      Dossier Vulnerability Node:
                    </span>
                    <span className="font-medium text-amber-500 max-w-[160px] truncate text-right">{summaryMetrics.lowestSec || "N/A"}</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-border/60 pt-2 mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Confidence Target: Optimized</span>
                <span className="font-mono bg-muted px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight text-foreground uppercase">CRUNCHBASE PRO CORE</span>
              </div>
            </div>

            {/* Platform Readiness Card */}
            <div className="md:col-span-3 bg-gradient-to-br from-primary/[0.02] to-primary/[0.06] border border-primary/10 rounded-xl p-4 flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase block">System Readiness</span>
                <h3 className="text-sm font-bold tracking-tight mt-1.5 text-foreground">Strategic Intelligence Portal</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Data structured to serve real-time screening parameters and evaluation metrics for campus interaction tracks.
                </p>
              </div>
              <div className="mt-2">
                <Badge variant="outline" className="bg-background border-primary/20 text-primary font-mono font-semibold text-[10px] tracking-tight px-2 py-0">
                  READY FOR RECRUITMENT
                </Badge>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Glassmorphic Sticky Navigation Row */}
      <div className="sticky top-[56px] sm:top-[60px] z-30 border-b border-border/80 bg-background/75 backdrop-blur-md shadow-xs">
        <div className="mx-auto max-w-5xl px-4 flex items-center justify-between">
          <div
            ref={tabsRef}
            className="flex gap-1 overflow-x-auto py-2.5 no-scrollbar w-full"
          >
            {sections.map((s, i) => {
              const isActive = i === active;
              const isPopulated = s.fields.some((f) => !isNullish((profile as Record<string, unknown>)[f.key]));
              return (
                <button
                  key={s.id}
                  data-tab={i}
                  onClick={() => scrollToSection(i)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold tracking-tight whitespace-nowrap transition-all duration-200 flex items-center gap-2 border ${
                    isActive
                      ? "bg-foreground text-background border-foreground shadow-sm scale-[1.02]"
                      : "text-muted-foreground border-transparent hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{s.title}</span>
                  {!isPopulated && (
                    <span className="h-1 w-1 rounded-full bg-amber-500/80" />
                  )}
                </button>
              );
            })}
          </div>
          <div className="hidden lg:flex items-center gap-1 pl-4 text-muted-foreground/40 border-l border-border/60">
            <Compass className="h-4 w-4 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Intelligence Grid Viewport */}
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        {sections.map((section, i) => {
          const Icon = section.icon;
          const populatedCount = section.fields.filter(
            (f) => !isNullish((profile as Record<string, unknown>)[f.key]),
          ).length;
          const completionPercentage = Math.round((populatedCount / section.fields.length) * 100);

          return (
            <div
              key={section.id}
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
              className="scroll-mt-24 transition-all duration-300"
            >
              <Card className="border border-border/80 shadow-xs hover:shadow-md hover:border-border transition-all duration-200 overflow-hidden group">
                
                {/* Advanced Micro Analytics Bar above Header */}
                <div className="w-full bg-muted/30 h-1 overflow-hidden">
                  <div 
                    className="bg-primary/60 h-1 transition-all duration-500" 
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>

                <CardHeader className="flex flex-row items-center gap-3.5 space-y-0 bg-muted/10 px-4 sm:px-6 py-4 border-b border-border/40">
                  <div className="rounded-lg border border-border/60 bg-background p-2 text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-2xs">
                    <Icon className="h-4 w-4 stroke-[2]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="font-bold tracking-tight text-base sm:text-lg text-foreground truncate">
                      {section.title}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] font-mono font-bold text-muted-foreground/70">
                      {completionPercentage}% DATA INTEGRITY
                    </span>
                    <Badge variant={completionPercentage === 100 ? "default" : "secondary"} className="text-[11px] font-mono tracking-tight font-bold px-2.5 py-0.5 rounded-md">
                      {populatedCount} / {section.fields.length}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="px-4 sm:px-6 py-4 bg-card">
                  <div className="divide-y divide-border/40">
                    {section.fields.map((field) => (
                      <FieldRow
                        key={field.key}
                        field={field}
                        value={(profile as Record<string, unknown>)[field.key]}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}