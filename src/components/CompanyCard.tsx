import { memo } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  MapPin,
  Users,
  TrendingDown,
  TrendingUp,
  Minus,
} from "lucide-react";
import { CompanyLogo } from "./CompanyLogo";
import { useCompany } from "@/context/CompanyContext";
import type { CompanySummary } from "@/lib/companyData";

const NULLISH = new Set(["", "na", "n/a", "none", "-", "null", "undefined"]);
const display = (v?: string) => {
  const t = (v ?? "").trim();
  if (!t || NULLISH.has(t.toLowerCase()))
    return <span className="text-muted-foreground/50 font-normal">—</span>;
  return <>{t}</>;
};

const TYPE_BADGE_STYLE: Record<string, string> = {
  "Super Dream": "bg-[hsl(var(--super-dream))]/15 text-[hsl(var(--super-dream))] dark:bg-[hsl(var(--super-dream))]/20 border border-[hsl(var(--super-dream))]/30",
  Dream: "bg-[hsl(var(--dream))]/15 text-[hsl(var(--dream))] dark:bg-[hsl(var(--dream))]/20 border border-[hsl(var(--dream))]/30",
  Standard: "bg-[hsl(var(--standard))]/15 text-[hsl(var(--standard))] dark:bg-[hsl(var(--standard))]/20 border border-[hsl(var(--standard))]/30",
  Regular: "bg-[hsl(var(--regular))]/15 text-[hsl(var(--regular))] dark:bg-[hsl(var(--regular))]/20 border border-[hsl(var(--regular))]/30",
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
  const isGrowthNullish = !growth || NULLISH.has(growth.toLowerCase());
  const negative = growth.startsWith("-");
  const badgeStyle = (company.company_type && TYPE_BADGE_STYLE[company.company_type]) ?? "bg-muted text-muted-foreground border border-border/50";

  // Build descriptive ARIA label for screen readers to convey full dashboard state
  const yoyText = isGrowthNullish ? "Not available" : growth;
  const headcountText = (company.employee_size ?? "").trim();
  const hasHeadcount = headcountText && !NULLISH.has(headcountText.toLowerCase());
  const addressText = (company.headquarters_address ?? "").trim();
  const hasAddress = addressText && !NULLISH.has(addressText.toLowerCase());

  const ariaLabel = `Open intelligence for ${company.name}. Type: ${company.company_type || "Standard"}. YoY growth: ${yoyText}. Headcount: ${hasHeadcount ? headcountText : "Not available"}.${hasAddress ? ` Headquarters: ${addressText}.` : ""}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-full w-full overflow-hidden rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background"
      aria-label={ariaLabel}
    >
      {/* Premium top gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between gap-3">
        <CompanyLogo
          name={company.name}
          websiteUrl={company.website_url}
          fallbackUrl={company.logo_url}
          size={44}
          className="ring-1 ring-border/40 rounded-lg shadow-sm"
        />

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${badgeStyle}`}
          >
            {company.company_type || "—"}
          </span>

          <span className="text-[10px] font-medium tracking-wide uppercase text-muted-foreground/70">
            Year-over-Year
          </span>
        </div>
      </div>

      <div className="relative mt-4">
        <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
          {company.name}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground/80 font-medium">
          {company.short_name}
        </p>

        {/* Responsive, balanced metric block */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {/* YoY Growth Block */}
          <div className="col-span-3 sm:col-span-1 rounded-lg border border-border/40 bg-muted/10 p-2.5 transition-colors group-hover:bg-muted/20">
            <div className="flex items-center gap-2">
              {isGrowthNullish ? (
                <Minus className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
              ) : negative ? (
                <TrendingDown className="h-3.5 w-3.5 text-destructive shrink-0" />
              ) : (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold tracking-tight text-foreground">
                  {display(growth)}
                </div>
                <div className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground/85">
                  {isGrowthNullish ? "Trend" : negative ? "Decline" : "Growth"}
                </div>
              </div>
            </div>
          </div>

          {/* Headcount Block */}
          <div className="col-span-3 sm:col-span-2 rounded-lg border border-border/40 bg-muted/10 p-2.5 transition-colors group-hover:bg-muted/20">
            <div className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold tracking-tight text-foreground">
                  {display(company.employee_size)}
                </div>
                <div className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground/85">
                  Headcount
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary metadata section */}
        <div className="mt-4 space-y-1.5 border-t border-border/30 pt-3">
          <div className="flex items-center gap-2 text-muted-foreground/80 pr-16 transition-colors group-hover:text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
            <span className="line-clamp-1 text-[11px] font-medium">{display(company.headquarters_address)}</span>
          </div>
        </div>
      </div>

      {/* Premium Vercel/Stripe hover CTA affordance */}
      <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
          View
        </span>
        <ArrowRight className="h-3.5 w-3.5 text-primary" />
      </div>
    </button>
  );
}

export const CompanyCard = memo(CompanyCardImpl);
