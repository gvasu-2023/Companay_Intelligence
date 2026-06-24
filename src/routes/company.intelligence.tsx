import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { buildIntelligenceSections, type FieldDef } from "@/data/intelligenceData";
import { isNullish, splitItems, asString } from "@/lib/companyData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/company/intelligence")({
  component: CompanyIntelligence,
});

function NotAvailable() {
  return (
    <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground italic">
      Not Available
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
        className="text-primary underline-offset-2 hover:underline break-all"
      >
        {s}
      </a>
    );
  }
  if (type === "video") {
    return (
      <a href={s} target="_blank" rel="noreferrer" className="text-primary hover:underline">
        ▶ Watch video
      </a>
    );
  }
  if (type === "rating") {
    return <span className="font-semibold text-foreground">{s}</span>;
  }
  if (type === "list" || /[;\n•]/.test(s) || (type === "auto" && s.split(",").length > 3)) {
    const items = splitItems(s).length ? splitItems(s) : s.split(",").map((x) => x.trim());
    return (
      <div className="flex flex-wrap gap-1.5">
        {items.map((it, i) => (
          <span
            key={i}
            className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
          >
            {it}
          </span>
        ))}
      </div>
    );
  }
  if (type === "paragraph" || s.length > 120) {
    return <p className="text-sm text-foreground leading-relaxed">{s}</p>;
  }
  return <span className="text-sm text-foreground">{s}</span>;
}

function FieldRow({ field, value }: { field: FieldDef; value: unknown }) {
  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-2 border-b border-border last:border-0">
      <div className="sm:w-1/3 text-xs sm:text-sm font-medium text-muted-foreground">
        {field.label}
      </div>
      <div className="sm:w-2/3">{renderValue(value, field)}</div>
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

  useEffect(() => {
    const onScroll = () => {
      if (isScrollingRef.current) return;
      let current = 0;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < 200) current = i;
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
    window.scrollTo({ top: el.offsetTop - 120, behavior: "smooth" });
    window.setTimeout(() => {
      isScrollingRef.current = false;
    }, 700);
  };

  if (!profile) {
    return <div className="p-6 text-sm text-muted-foreground">Loading company data…</div>;
  }

  return (
    <div>
      <div
        ref={tabsRef}
        className="sticky top-[60px] z-20 flex gap-1 overflow-x-auto border-b border-border bg-card px-2 py-2 no-scrollbar"
      >
        {sections.map((s, i) => (
          <button
            key={s.id}
            data-tab={i}
            onClick={() => scrollToSection(i)}
            className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              i === active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-4xl px-4 py-6 space-y-6">
        {sections.map((section, i) => {
          const Icon = section.icon;
          const populatedCount = section.fields.filter(
            (f) => !isNullish((profile as Record<string, unknown>)[f.key]),
          ).length;
          return (
            <div
              key={section.id}
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                  <div className="rounded-lg bg-accent p-2 text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="flex-1 font-heading text-lg">{section.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {populatedCount}/{section.fields.length}
                  </Badge>
                </CardHeader>
                <CardContent>
                  {section.fields.map((field) => (
                    <FieldRow
                      key={field.key}
                      field={field}
                      value={(profile as Record<string, unknown>)[field.key]}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
