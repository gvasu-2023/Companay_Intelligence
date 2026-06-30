import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, X, SlidersHorizontal, RefreshCw, Layers, Briefcase, Info } from "lucide-react";
import { COLLEGE_NAME, COLLEGE_SHORT } from "@/data/seedCompanies";
import { type CompanySummary } from "@/lib/companyData";
import { useCompanies } from "@/lib/companyApi";

import { CompanyCard } from "@/components/CompanyCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${COLLEGE_NAME} Companies Research & Placement Analytics Portal` },
      {
        name: "description",
        content: `${COLLEGE_NAME} Placement Intelligence Hub — your strategic edge for campus placements.`,
      },
    ],
  }),
  component: Index,
});

const FILTERS = [
  { label: "All Companies", type: null, color: "border-muted-foreground/30 text-foreground bg-secondary/50" },
  { label: "Super Dream", type: "Super Dream", color: "border-amber-500/30 text-amber-500 bg-amber-500/5" },
  { label: "Dream", type: "Dream", color: "border-purple-500/30 text-purple-500 bg-purple-500/5" },
  { label: "Standard", type: "Standard", color: "border-blue-500/30 text-blue-500 bg-blue-500/5" },
  { label: "Regular", type: "Regular", color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/5" },
] as const;

function useDebounced<T>(value: T, ms = 200): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setV(value), ms);
    return () => window.clearTimeout(id);
  }, [value, ms]);
  return v;
}

function Index() {
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query, 200);
  const [filter, setFilter] = useState<string | null>(null);

  const companiesQuery = useCompanies();
  const all: CompanySummary[] = companiesQuery.data ?? [];

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: all.length };
    for (const f of FILTERS)
      if (f.type) c[f.type] = all.filter((x) => x.company_type === f.type).length;
    return c;
  }, [all]);

  const filtered = useMemo(() => {
    let list = all;
    if (filter) list = list.filter((c) => c.company_type === filter);
    if (debounced.trim()) {
      const q = debounced.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.short_name.toLowerCase().includes(q) ||
          (c.headquarters_address ?? "").toLowerCase().includes(q),
      );
    }
    return list;
  }, [all, filter, debounced]);

  const reset = () => {
    setQuery("");
    setFilter(null);
  };

  const activeFilterLabel = FILTERS.find((f) => f.type === filter)?.label ?? "All Companies";
  const isSearching = query !== debounced;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-muted/20 via-background to-background antialiased selection:bg-primary/10">
      {/* Platform Header */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-gradient-to-b from-card to-muted font-mono text-xs font-bold shadow-sm tracking-tighter">
                {COLLEGE_SHORT}
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-semibold tracking-tight text-foreground truncate">
                  {COLLEGE_NAME}
                </h1>
                <p className="text-xs text-muted-foreground font-medium flex items-center gap-1.5 truncate">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Placement Intelligence Hub
                </p>
              </div>
            </div>

            {/* Live Counter Panel */}
            <div className="hidden md:flex items-center gap-6 text-xs border border-border/80 rounded-full px-4 py-1.5 bg-card/50 shadow-sm">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Total Tracked:</span>
                <span className="font-semibold text-foreground">{counts.All}</span>
              </div>
              <div className="h-3 w-[1px] bg-border" />
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
                <span className="text-muted-foreground">Super Dream:</span>
                <span className="font-semibold text-foreground">{counts["Super Dream"] ?? 0}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Workspace Toolbar Dashboard Section */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Contextual Title Info */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Corporate Landscape
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Real-time metrics and dynamic tier matrices mapping current placement avenues.
              </p>
            </div>

            {/* Modern Search Field Container */}
            <div className="relative w-full lg:max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                <Search className={`h-4 w-4 transition-colors ${isSearching ? "text-primary animate-pulse" : "text-muted-foreground"}`} />
              </div>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter index by corporate name, acronym, or headquarters..."
                className="h-10 pl-10 pr-10 bg-card/60 border-border/80 focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:border-primary/40 placeholder:text-muted-foreground/60 rounded-lg shadow-inner text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search matching configurations"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground/60 hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <hr className="border-border/60" />

          {/* Premium Filter Strip */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium pr-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Segment:</span>
              </div>
              {FILTERS.map((f) => {
                const active = filter === f.type;
                const count = f.type ? (counts[f.type] ?? 0) : counts.All;
                return (
                  <button
                    key={f.label ?? "all"}
                    onClick={() => setFilter(f.type)}
                    className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium border transition-all duration-200 shadow-sm ${
                      active
                        ? `${f.color} ring-1 ring-border/20 font-semibold`
                        : "border-border/60 bg-card/40 text-muted-foreground hover:text-foreground hover:bg-card hover:border-border"
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                        active ? "bg-foreground/10 text-inherit" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Query Summary Pill */}
            {(filter || query) && (
              <div className="flex items-center justify-between sm:justify-end gap-2 text-xs border border-dashed border-border/80 bg-muted/30 pl-3 pr-1.5 py-1 rounded-md">
                <span className="text-muted-foreground font-medium">
                  Matches for <span className="text-foreground font-semibold">"{activeFilterLabel}"</span>
                  {query && <> with query <span className="text-foreground font-semibold">"{query}"</span></>}:{" "}
                  <span className="text-primary font-bold font-mono">{filtered.length}</span>
                </span>
                <Button onClick={reset} variant="ghost" className="h-6 px-1.5 text-[11px] text-muted-foreground hover:text-foreground" size="sm">
                  Clear
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Context Canvas View */}
        {companiesQuery.isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border/60 bg-card/30 backdrop-blur-xs p-20 text-center shadow-xs">
            <RefreshCw className="h-7 w-7 text-muted-foreground/60 animate-spin mb-4 stroke-[1.5]" />
            <p className="text-sm font-medium text-foreground">Synchronizing pipeline registry...</p>
            <p className="text-xs text-muted-foreground mt-1">Fetching metadata from centralized analytical nodes.</p>
          </div>
        ) : companiesQuery.isError ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-destructive/20 bg-destructive/5 p-16 text-center max-w-xl mx-auto">
            <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mb-4">
              <Info className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">Remote Connection Disturbance</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Unable to reach the analytical API endpoint right now. Check network rules or re-authenticate.
            </p>
            <Button
              onClick={() => companiesQuery.refetch()}
              className="mt-4 h-9 font-medium shadow-sm"
              variant="outline"
              size="sm"
            >
              <RefreshCw className="mr-2 h-3.5 w-3.5" />
              Retry Connection
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/30 p-16 text-center max-w-md mx-auto">
            <div className="h-9 w-9 rounded-lg border border-border bg-background flex items-center justify-center text-muted-foreground mb-4 shadow-xs">
              <Layers className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium text-foreground">No records match parameters</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              Refine your search parameters or check your active tier segments.
            </p>
            <Button onClick={reset} className="mt-4 h-8 text-xs font-medium" variant="secondary" size="sm">
              Reset filter matrix
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-in fade-in duration-300">
            {filtered.map((c) => (
              <div key={c.company_id} className="group transition-all duration-200 hover:-translate-y-0.5">
                <CompanyCard company={c} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}