import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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
  { label: "All", type: null, color: "bg-primary text-primary-foreground" },
  { label: "Super Dream", type: "Super Dream", color: "bg-[hsl(var(--super-dream))] text-white" },
  { label: "Dream", type: "Dream", color: "bg-[hsl(var(--dream))] text-white" },
  { label: "Standard", type: "Standard", color: "bg-[hsl(var(--standard))] text-white" },
  { label: "Regular", type: "Regular", color: "bg-[hsl(var(--regular))] text-white" },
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

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <div className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {COLLEGE_SHORT} · Intelligence Platform
          </div>
          <h1 className="mt-4 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            {COLLEGE_NAME}
            <span className="block text-muted-foreground font-medium text-base sm:text-lg mt-1">
              Companies Research & Placement Analytics Portal
            </span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your strategic edge for campus placements.
          </p>

          <div className="relative mt-6 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search companies by name, HQ…"
              className="pl-9 pr-9 h-11"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-5">
          {FILTERS.map((f) => {
            const active = filter === f.type;
            const count = f.type ? (counts[f.type] ?? 0) : counts.All;
            return (
              <button
                key={f.label}
                onClick={() => setFilter(f.type)}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                  active
                    ? `${f.color} border-transparent`
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {f.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? "bg-white/20" : "bg-muted text-muted-foreground"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {companiesQuery.isLoading ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            Loading companies…
          </div>
        ) : companiesQuery.isError ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">Failed to load companies.</p>
            <Button
              onClick={() => companiesQuery.refetch()}
              className="mt-3"
              variant="outline"
              size="sm"
            >
              Retry
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">No companies match your filters.</p>
            <Button onClick={reset} className="mt-3" variant="outline" size="sm">
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((c) => (
              <CompanyCard key={c.company_id} company={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
