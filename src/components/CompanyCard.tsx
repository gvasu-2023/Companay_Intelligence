import { memo } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  MapPin,
  Users,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { CompanyLogo } from "./CompanyLogo";
import { useCompany } from "@/context/CompanyContext";
import type { CompanySummary } from "@/lib/companyData";

const NULLISH = new Set(["", "na", "n/a", "none", "-", "null", "undefined"]);
const display = (v?: string) => {
  const t = (v ?? "").trim();
  if (!t || NULLISH.has(t.toLowerCase()))
    return <span className="italic text-muted-foreground">not publicly available</span>;
  return <>{t}</>;
};

const TYPE_COLOR: Record<string, string> = {
  "Super Dream": "bg-[hsl(var(--super-dream))]",
  Dream: "bg-[hsl(var(--dream))]",
  Standard: "bg-[hsl(var(--standard))]",
  Regular: "bg-[hsl(var(--regular))]",
};

interface Props {
  company: CompanySummary;
}

function CompanyCardImpl({ company }: Props) {
  const navigate = useNavigate();
  const { selectCompany } = useCompany();

  const onClick = () => {
    selectCompany({
      companyId: company.company_id,
      companyName: company.name,
      logoUrl: company.logo_url,
    });
    navigate({ to: "/company/intelligence" });
  };

  const growth = (company.yoy_growth_rate ?? "").trim();
  const negative = growth.startsWith("-");
  const typeColor = TYPE_COLOR[company.company_type] ?? "bg-muted";

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-full overflow-hidden rounded-xl border border-border/70 bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary"
      aria-label={`Open intelligence for ${company.name}`}
    >
      {/* Premium top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-16 w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(99,102,241,0.00), rgba(99,102,241,0.18), rgba(16,185,129,0.12), rgba(236,72,153,0.08))",
        }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <CompanyLogo
          name={company.name}
          websiteUrl={company.website_url}
          fallbackUrl={company.logo_url}
          size={48}
          className="ring-1 ring-border/60"
        />

        <div className="flex flex-col items-end gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white ${typeColor}`}
          >
            {company.company_type || "—"}
          </span>

          {/* Stripe-style micro metric */}
          <span className="text-[11px] font-medium text-muted-foreground">
            Year-over-Year
          </span>
        </div>
      </div>

      <div className="relative mt-3">
        <h3 className="font-heading text-lg font-semibold leading-tight text-foreground">
          {company.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{company.short_name}</p>

        {/* Stripe-style metric block (No API changes; uses existing fields) */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg border border-border/60 bg-muted/20 p-2">
            <div className="flex items-center gap-2">
              {negative ? (
                <TrendingDown className="h-4 w-4 text-destructive" />
              ) : (
                <TrendingUp className="h-4 w-4 text-[hsl(var(--standard))]" />
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-foreground">
                  {display(growth)}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {negative ? "Decline" : "Growth"}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border/60 bg-muted/20 p-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-foreground">
                  {display(company.employee_size)}
                </div>
                <div className="text-[10px] text-muted-foreground">Headcount</div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary info rows */}
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="line-clamp-1 text-sm">{display(company.headquarters_address)}</span>
          </div>
        </div>
      </div>

      {/* Vercel/Stripe arrow affordance */}
      <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2">
        <span className="text-[11px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
          View
        </span>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </button>
  );
}

export const CompanyCard = memo(CompanyCardImpl);

