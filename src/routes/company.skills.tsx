import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, ChevronUp, Lock } from "lucide-react";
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
      color: "bg-[#3b82f6]",
      tint: "bg-blue-50 text-blue-700 border-blue-200",
    },
    AP: {
      label: "Apply",
      color: "bg-[#22c55e]",
      tint: "bg-green-50 text-green-700 border-green-200",
    },
    AS: {
      label: "Analyze",
      color: "bg-[#eab308]",
      tint: "bg-yellow-50 text-yellow-800 border-yellow-200",
    },
    EV: { label: "Evaluate", color: "bg-[#ef4444]", tint: "bg-red-50 text-red-700 border-red-200" },
    CR: {
      label: "Create",
      color: "bg-[#a855f7]",
      tint: "bg-purple-50 text-purple-700 border-purple-200",
    },
  };

const CRIT_META: Record<DashboardSkill["criticality"], string> = {
  Critical: "border-red-200 bg-red-50 text-red-700",
  Important: "border-amber-200 bg-amber-50 text-amber-700",
  Baseline: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

function SkillCard({ skill, topics }: { skill: DashboardSkill; topics: string[] }) {
  const [open, setOpen] = useState(false);
  const bloom = BLOOM_META[skill.bloom];

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <CardTitle className="font-heading text-base text-foreground">{skill.name}</CardTitle>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${bloom.tint}`}
              >
                {skill.bloom} · {bloom.label}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${CRIT_META[skill.criticality]}`}
              >
                {skill.criticality}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="font-heading text-2xl font-bold text-foreground">
              {skill.requiredLevel}
            </div>
            <div className="text-[10px] text-muted-foreground">/ 10</div>
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className={`h-full ${bloom.color}`}
            style={{ width: `${(skill.requiredLevel / 10) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-md border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-muted"
        >
          <span>10-Level Roadmap</span>
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {open && (
          <ol className="mt-3 space-y-1.5">
            {topics.map((topic, i) => {
              const level = i + 1;
              const locked = level > skill.requiredLevel;
              return (
                <li
                  key={i}
                  className={`flex items-start gap-2 rounded-md border px-3 py-2 text-xs ${
                    locked
                      ? "border-dashed border-border bg-muted/40 text-muted-foreground"
                      : "border-border bg-card text-foreground"
                  }`}
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-secondary-foreground">
                    {level}
                  </span>
                  <span className="flex-1">{topic}</span>
                  {locked && (
                    <span className="inline-flex items-center gap-1 text-[10px] italic">
                      <Lock className="h-3 w-3" /> Beyond scope
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}

function SkillIntelligence() {
  const { profile, skills, selected } = useCompany();
  const topicsQuery = useCompanySkills(selected?.companyId);

  if (!profile) {
    return <div className="p-6 text-sm text-muted-foreground">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 space-y-6">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <CompanyLogo
          name={profile.name}
          websiteUrl={profile.website_url}
          fallbackUrl={profile.logo_url}
          size={44}
        />
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
          {profile.short_name || profile.name} Skill Intelligence
        </h1>
      </div>

      <div>
        <h2 className="mb-2 font-heading text-sm font-semibold text-foreground">Bloom Levels</h2>
        <div className="grid grid-cols-5 gap-2">
          {(Object.keys(BLOOM_META) as DashboardSkill["bloom"][]).map((k) => (
            <div
              key={k}
              className={`rounded-md border px-2 py-2 text-center text-[11px] ${BLOOM_META[k].tint}`}
            >
              <div className="font-bold">{k}</div>
              <div className="opacity-80">{BLOOM_META[k].label}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-heading text-sm font-semibold text-foreground">Criticality</h2>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(CRIT_META) as DashboardSkill["criticality"][]).map((k) => (
            <div
              key={k}
              className={`rounded-md border px-3 py-2 text-center text-xs font-medium ${CRIT_META[k]}`}
            >
              {k}
            </div>
          ))}
        </div>
      </div>

      {topicsQuery.isLoading ? (
        <div className="text-sm text-muted-foreground">Loading skill roadmaps…</div>
      ) : topicsQuery.isError ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
          Failed to load skill topics.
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
  );
}
