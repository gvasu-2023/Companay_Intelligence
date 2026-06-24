import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { ExternalLink, Linkedin } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { CompanyLogo } from "@/components/CompanyLogo";
import { useCompany } from "@/context/CompanyContext";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/company")({
  component: CompanyLayout,
});

function CompanyLayout() {
  const navigate = useNavigate();
  const { selected, profile } = useCompany();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Redirect /company → /company/intelligence
  useEffect(() => {
    if (pathname === "/company" || pathname === "/company/") {
      navigate({ to: "/company/intelligence", replace: true });
    }
  }, [pathname, navigate]);

  // If no selection, send back to landing
  useEffect(() => {
    if (selected === null && typeof window !== "undefined") {
      const raw = window.localStorage.getItem("selected-company");
      if (!raw) navigate({ to: "/", replace: true });
    }
  }, [selected, navigate]);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-card px-4 py-3">
            <SidebarTrigger />
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {profile && (
                <>
                  <CompanyLogo
                    name={profile.name}
                    websiteUrl={profile.website_url}
                    fallbackUrl={profile.logo_url}
                    size={36}
                  />
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-semibold text-foreground truncate">
                      {profile.name}
                    </div>
                    <span className="inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
                      {String(profile.category || "Company")}
                    </span>
                  </div>
                </>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-2">
              {profile?.website_url ? (
                <Button asChild variant="outline" size="sm">
                  <a href={String(profile.website_url)} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Website
                  </a>
                </Button>
              ) : null}
              {profile?.linkedin_url ? (
                <Button asChild variant="outline" size="sm">
                  <a href={String(profile.linkedin_url)} target="_blank" rel="noreferrer">
                    <Linkedin className="h-3.5 w-3.5 mr-1.5" />
                    LinkedIn
                  </a>
                </Button>
              ) : null}
            </div>
          </header>
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
