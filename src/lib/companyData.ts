export interface CompanySummary {
  company_id: number;
  name: string;
  short_name: string;
  logo_url: string;
  category: string;
  company_type: string;
  incorporation_year?: number | string;
  employee_size?: string;
  headquarters_address?: string;
  operating_countries?: string;
  office_locations?: string;
  yoy_growth_rate?: string;
  website_url?: string;
}

export type CompanyProfile = CompanySummary & Record<string, unknown>;

export interface DashboardSkill {
  id: number;
  name: string;
  requiredLevel: number; // 1..10
  proficiency: string;
  bloom: "CU" | "AP" | "AS" | "EV" | "CR";
  criticality: "Critical" | "Important" | "Baseline";
  difficulty: "EXPERT" | "ADVANCED" | "PRO" | "BEGINNER";
}

export const asString = (v: unknown): string =>
  v === null || v === undefined ? "" : String(v);

export const asRecord = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

const NULLISH = new Set(["", "na", "n/a", "none", "-", "null", "undefined"]);
export const isNullish = (v: unknown): boolean =>
  NULLISH.has(asString(v).trim().toLowerCase());

export const splitItems = (v: unknown): string[] =>
  asString(v)
    .split(/\r?\n|[•;]|(?:\.\s)/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

export const titleCaseFromCode = (s: string): string =>
  s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const scoreToDifficulty = (n: number): DashboardSkill["difficulty"] =>
  n >= 8 ? "EXPERT" : n >= 6 ? "ADVANCED" : n >= 4 ? "PRO" : "BEGINNER";

export const proficiencyToBloom = (n: number): DashboardSkill["bloom"] =>
  n <= 2 ? "CU" : n <= 4 ? "AP" : n <= 6 ? "AS" : n <= 8 ? "EV" : "CR";

export const scoreToCriticality = (n: number): DashboardSkill["criticality"] =>
  n >= 7 ? "Critical" : n >= 5 ? "Important" : "Baseline";

export function normalizeCompanySummary(short_json: unknown, company_id = 0): CompanySummary {
  const o = asRecord(short_json);
  return {
    company_id,
    name: asString(o.name),
    short_name: asString(o.short_name || o.name),
    logo_url: asString(o.logo_url),
    category: asString(o.category),
    company_type: asString(o.company_type),
    incorporation_year: o.incorporation_year as number | string | undefined,
    employee_size: asString(o.employee_size),
    headquarters_address: asString(o.headquarters_address),
    operating_countries: asString(o.operating_countries),
    office_locations: asString(o.office_locations),
    yoy_growth_rate: asString(o.yoy_growth_rate),
    website_url: asString(o.website_url),
  };
}

export function normalizeCompanyProfile(
  full_json: unknown,
  short_json: unknown,
  company_id = 0
): CompanyProfile {
  const full = asRecord(full_json);
  const summary = normalizeCompanySummary(short_json, company_id);
  return { ...summary, ...full } as CompanyProfile;
}

export function normalizeDashboardSkills(
  skillLevels: Array<{
    skill_set_id: number;
    skill_set_name: string;
    required_level: number;
    required_proficiency: string;
  }> = []
): DashboardSkill[] {
  return [...skillLevels]
    .sort((a, b) => b.required_level - a.required_level)
    .map((s) => ({
      id: s.skill_set_id,
      name: s.skill_set_name,
      requiredLevel: s.required_level,
      proficiency: s.required_proficiency,
      bloom: proficiencyToBloom(s.required_level),
      criticality: scoreToCriticality(s.required_level),
      difficulty: scoreToDifficulty(s.required_level),
    }));
}
