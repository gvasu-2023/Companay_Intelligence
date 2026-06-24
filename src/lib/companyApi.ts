import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import {
  normalizeCompanyProfile,
  normalizeCompanySummary,
  normalizeDashboardSkills,
  type CompanyProfile,
  type CompanySummary,
  type DashboardSkill,
} from "@/lib/companyData";

type CompanyJsonRow = {
  company_id: number;
  short_json: unknown;
  full_json: unknown;
};

type CompanyJsonSummaryRow = {
  company_id: number;
  short_json: unknown;
};

export function useCompanies() {
  return useQuery({
    queryKey: ["companies"],
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    queryFn: async (): Promise<CompanySummary[]> => {
      const { data, error } = await supabase
        .from("company_json")
        .select("company_id, short_json")
        .order("company_id", { ascending: true });

      if (error) throw error;
      const rows = (data ?? []) as CompanyJsonSummaryRow[];
      return rows.map((r) => normalizeCompanySummary(r.short_json, r.company_id));
    },
  });
}

export function useCompanyProfile(id: number | string | null | undefined) {
  const companyId = typeof id === "number" ? id : Number(id);

  return useQuery({
    queryKey: ["company", companyId],
    enabled: Number.isFinite(companyId) && companyId > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    queryFn: async (): Promise<CompanyProfile> => {
      const { data, error } = await supabase
        .from("company_json")
        .select("company_id, short_json, full_json")
        .eq("company_id", companyId)
        .single();

      if (error) throw error;
      const row = data as CompanyJsonRow;
      return normalizeCompanyProfile(row.full_json, row.short_json, row.company_id);
    },
  });
}

type RawSkillLevelForNormalizer = {
  skill_set_id: number;
  skill_set_name: string;
  required_level: number;
  required_proficiency: string;
};

export type CompanySkillsData = {
  skills: DashboardSkill[];
  topicsBySkillId: Record<number, string[]>; // ladder for SkillIntelligence roadmap
};

export function useCompanySkills(id: number | string | null | undefined) {
  const companyId = typeof id === "number" ? id : Number(id);

  return useQuery({
    queryKey: ["company-skills", companyId],
    enabled: Number.isFinite(companyId) && companyId > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    queryFn: async (): Promise<CompanySkillsData> => {
      // 1) skill_levels + skill_set_master + proficiency_levels
      // Only allowed tables are used.
      const { data: skillRows, error: skillError } = await supabase
        .from("company_skill_levels")
        .select(
          "skill_set_id, required_level, required_proficiency_level_id, skill_set_master(skill_set_name, skill_set_id), proficiency_levels(proficiency_name, proficiency_level_id)",
        )
        .eq("company_id", companyId);

      if (skillError) throw skillError;

      const mappedForNormalizer: RawSkillLevelForNormalizer[] = (skillRows ?? []).map((r: any) => ({
        skill_set_id: Number(r.skill_set_id),
        skill_set_name: String(r.skill_set_master?.skill_set_name ?? ""),
        required_level: Number(r.required_level),
        required_proficiency: String(r.proficiency_levels?.proficiency_name ?? ""),
      }));

      const skills = normalizeDashboardSkills(
        mappedForNormalizer.map((s) => ({
          skill_set_id: s.skill_set_id,
          skill_set_name: s.skill_set_name,
          required_level: s.required_level,
          required_proficiency: s.required_proficiency,
        })),
      );

      // 2) skill topics ladder (10 levels) from skill_set_topics
      const { data: topicRows, error: topicError } = await supabase
        .from("skill_set_topics")
        .select("skill_set_id, level_number, topics")
        .in(
          "skill_set_id",
          (mappedForNormalizer ?? []).map((s) => s.skill_set_id),
        )
        .order("skill_set_id", { ascending: true })
        .order("level_number", { ascending: true });

      if (topicError) throw topicError;

      const topicsBySkillId: Record<number, string[]> = {};
      for (const row of (topicRows ?? []) as any[]) {
        const sid = Number(row.skill_set_id);
        const level = Number(row.level_number);
        const topics = row.topics;
        if (!topicsBySkillId[sid]) topicsBySkillId[sid] = Array.from({ length: 10 }, () => "");
        // Expect topics to be string (seed ladder). Put at index level-1.
        topicsBySkillId[sid][level - 1] =
          typeof topics === "string" ? topics : String(topics ?? "");
      }

      // Remove empty placeholders at the end to keep same render as SKILL_TOPICS
      for (const sidStr of Object.keys(topicsBySkillId)) {
        const sid = Number(sidStr);
        const arr = topicsBySkillId[sid];
        topicsBySkillId[sid] = arr.filter((t) => t && t.trim().length > 0);
      }

      return { skills, topicsBySkillId };
    },
  });
}
