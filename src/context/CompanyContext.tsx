import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type CompanyProfile, type DashboardSkill } from "@/lib/companyData";
import { useCompanyProfile, useCompanySkills } from "@/lib/companyApi";

const STORAGE_KEY = "selected-company";

interface StoredCompany {
  companyId: number;
  companyName: string;
  logoUrl: string;
}

interface CompanyContextValue {
  selected: StoredCompany | null;
  profile: CompanyProfile | null;
  skills: DashboardSkill[];
  selectCompany: (c: StoredCompany) => void;
  clear: () => void;
}

const Ctx = createContext<CompanyContextValue | null>(null);

function readStored(): StoredCompany | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.companyId === "number") return parsed as StoredCompany;
  } catch {
    // ignore
  }
  return null;
}

export function CompanyProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<StoredCompany | null>(null);

  useEffect(() => {
    setSelected(readStored());
  }, []);

  const profileQuery = useCompanyProfile(selected?.companyId);
  const skillsQuery = useCompanySkills(selected?.companyId);

  const profile: CompanyProfile | null = profileQuery.data ?? null;
  const skills: DashboardSkill[] = skillsQuery.data?.skills ?? [];

  const selectCompany = (c: StoredCompany) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
    }
    setSelected(c);
  };

  const clear = () => {
    if (typeof window !== "undefined") window.localStorage.removeItem(STORAGE_KEY);
    setSelected(null);
  };

  return (
    <Ctx.Provider value={{ selected, profile, skills, selectCompany, clear }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCompany() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCompany must be used inside CompanyProvider");
  return v;
}
