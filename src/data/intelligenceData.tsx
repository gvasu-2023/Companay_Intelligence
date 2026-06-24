import {
  Building2,
  Eye,
  Users,
  DollarSign,
  Globe,
  Package,
  Cpu,
  Handshake,
  Swords,
  TrendingUp,
  Leaf,
  Heart,
  Newspaper,
  BarChart3,
  ShieldCheck,
  MapPin,
  ShieldAlert,
  GraduationCap,
  Award,
  Gift,
  Star,
  Mail,
  type LucideIcon,
} from "lucide-react";
import type { CompanyProfile } from "@/lib/companyData";

export type FieldType =
  | "text"
  | "paragraph"
  | "url"
  | "video"
  | "rating"
  | "list"
  | "auto";

export interface FieldDef {
  key: string;
  label: string;
  type?: FieldType;
}

export interface SectionDef {
  id: string;
  title: string;
  icon: LucideIcon;
  fields: FieldDef[];
}

export function buildIntelligenceSections(profile?: CompanyProfile): SectionDef[] {
  const _p = profile ?? ({} as CompanyProfile);
  void _p;
  return [
    {
      id: "identity",
      title: "Company Identity",
      icon: Building2,
      fields: [
        { key: "name", label: "Legal Name" },
        { key: "short_name", label: "Short Name" },
        { key: "category", label: "Category" },
        { key: "incorporation_year", label: "Incorporation Year" },
        { key: "nature_of_company", label: "Nature" },
      ],
    },
    {
      id: "overview",
      title: "Overview & Vision",
      icon: Eye,
      fields: [
        { key: "overview_text", label: "Overview", type: "paragraph" },
        { key: "vision_statement", label: "Vision", type: "paragraph" },
        { key: "mission_statement", label: "Mission", type: "paragraph" },
        { key: "core_values", label: "Core Values", type: "list" },
        { key: "history_timeline", label: "History", type: "list" },
      ],
    },
    {
      id: "leadership",
      title: "Leadership",
      icon: Users,
      fields: [
        { key: "ceo_name", label: "CEO" },
        { key: "ceo_linkedin_url", label: "CEO LinkedIn", type: "url" },
        { key: "key_leaders", label: "Key Leaders", type: "list" },
        { key: "board_members", label: "Board Members", type: "list" },
        { key: "warm_intro_pathways", label: "Warm Intro Pathways", type: "list" },
        { key: "decision_maker_access", label: "Decision Maker Access" },
      ],
    },
    {
      id: "financials",
      title: "Funding & Financials",
      icon: DollarSign,
      fields: [
        { key: "annual_revenue", label: "Annual Revenue" },
        { key: "annual_profit", label: "Annual Profit" },
        { key: "revenue_mix", label: "Revenue Mix" },
        { key: "valuation", label: "Valuation" },
        { key: "yoy_growth_rate", label: "YoY Growth" },
        { key: "profitability_status", label: "Profitability" },
        { key: "key_investors", label: "Key Investors", type: "list" },
        { key: "recent_funding_rounds", label: "Recent Funding" },
        { key: "total_capital_raised", label: "Total Capital Raised" },
        { key: "burn_rate", label: "Burn Rate" },
        { key: "runway_months", label: "Runway (months)" },
        { key: "burn_multiplier", label: "Burn Multiplier" },
      ],
    },
    {
      id: "global",
      title: "Global Presence",
      icon: Globe,
      fields: [
        { key: "headquarters_address", label: "HQ" },
        { key: "operating_countries", label: "Operating Countries", type: "list" },
        { key: "office_count", label: "Office Count" },
        { key: "office_locations", label: "Office Locations", type: "list" },
        { key: "employee_size", label: "Employee Size" },
      ],
    },
    {
      id: "products",
      title: "Products & Services",
      icon: Package,
      fields: [
        { key: "offerings_description", label: "Offerings", type: "list" },
        { key: "focus_sectors", label: "Focus Sectors", type: "list" },
        { key: "pain_points_addressed", label: "Pain Points Addressed", type: "list" },
        { key: "top_customers", label: "Top Customers", type: "list" },
        { key: "product_pipeline", label: "Pipeline", type: "list" },
        { key: "case_studies", label: "Case Studies", type: "list" },
      ],
    },
    {
      id: "tech",
      title: "Technology Stack",
      icon: Cpu,
      fields: [
        { key: "tech_stack", label: "Tech Stack", type: "list" },
        { key: "technology_partners", label: "Technology Partners", type: "list" },
        { key: "intellectual_property", label: "Intellectual Property", type: "list" },
        { key: "r_and_d_investment", label: "R&D Investment" },
        { key: "ai_ml_adoption_level", label: "AI/ML Adoption" },
        { key: "cybersecurity_posture", label: "Cybersecurity" },
        { key: "tech_adoption_rating", label: "Tech Adoption Rating" },
      ],
    },
    {
      id: "partnerships",
      title: "Partnerships & Ecosystem",
      icon: Handshake,
      fields: [
        { key: "partnership_ecosystem", label: "Ecosystem", type: "list" },
        { key: "industry_associations", label: "Associations", type: "list" },
        { key: "event_participation", label: "Events", type: "list" },
      ],
    },
    {
      id: "competition",
      title: "Competitive Landscape",
      icon: Swords,
      fields: [
        { key: "key_competitors", label: "Key Competitors", type: "list" },
        { key: "market_share_percentage", label: "Market Share" },
        { key: "competitive_advantages", label: "Advantages", type: "list" },
        { key: "weaknesses_gaps", label: "Weaknesses/Gaps", type: "list" },
        { key: "benchmark_vs_peers", label: "Benchmark vs Peers" },
      ],
    },
    {
      id: "market",
      title: "Market Opportunity",
      icon: TrendingUp,
      fields: [
        { key: "tam", label: "TAM" },
        { key: "sam", label: "SAM" },
        { key: "som", label: "SOM" },
        { key: "future_projections", label: "Future Projections" },
        { key: "strategic_priorities", label: "Strategic Priorities", type: "list" },
        { key: "innovation_roadmap", label: "Innovation Roadmap", type: "list" },
        { key: "go_to_market_strategy", label: "GTM Strategy" },
      ],
    },
    {
      id: "value-esg",
      title: "Core Value Proposition & ESG",
      icon: Leaf,
      fields: [
        { key: "core_value_proposition", label: "Core Value Prop", type: "list" },
        { key: "unique_differentiators", label: "Differentiators", type: "list" },
        { key: "esg_ratings", label: "ESG Ratings", type: "list" },
        { key: "sustainability_csr", label: "Sustainability & CSR" },
        { key: "carbon_footprint", label: "Carbon Footprint" },
        { key: "ethical_sourcing", label: "Ethical Sourcing" },
      ],
    },
    {
      id: "culture",
      title: "Culture & Work Life",
      icon: Heart,
      fields: [
        { key: "work_culture_summary", label: "Culture Summary" },
        { key: "manager_quality", label: "Manager Quality" },
        { key: "psychological_safety", label: "Psychological Safety" },
        { key: "feedback_culture", label: "Feedback Culture" },
        { key: "diversity_metrics", label: "Diversity" },
        { key: "diversity_inclusion_score", label: "DEI Score" },
        { key: "ethical_standards", label: "Ethics" },
        { key: "burnout_risk", label: "Burnout Risk" },
        { key: "mission_clarity", label: "Mission Clarity" },
        { key: "crisis_behavior", label: "Crisis Behavior" },
      ],
    },
    {
      id: "news",
      title: "Recent News & Milestones",
      icon: Newspaper,
      fields: [
        { key: "recent_news", label: "Recent News", type: "list" },
        { key: "awards_recognitions", label: "Awards", type: "list" },
        { key: "layoff_history", label: "Layoff History" },
      ],
    },
    {
      id: "sales",
      title: "Sales & Customer Metrics",
      icon: BarChart3,
      fields: [
        { key: "sales_motion", label: "Sales Motion" },
        { key: "customer_acquisition_cost", label: "CAC" },
        { key: "customer_lifetime_value", label: "LTV" },
        { key: "cac_ltv_ratio", label: "CAC:LTV" },
        { key: "churn_rate", label: "Churn Rate" },
        { key: "net_promoter_score", label: "NPS" },
        { key: "customer_concentration_risk", label: "Concentration Risk" },
        { key: "customer_testimonials", label: "Testimonials", type: "list" },
      ],
    },
    {
      id: "risk",
      title: "Risk & Compliance",
      icon: ShieldCheck,
      fields: [
        { key: "regulatory_status", label: "Regulatory Status", type: "list" },
        { key: "legal_issues", label: "Legal Issues" },
        { key: "supply_chain_dependencies", label: "Supply Chain", type: "list" },
        { key: "geopolitical_risks", label: "Geopolitical Risks", type: "list" },
        { key: "macro_risks", label: "Macro Risks", type: "list" },
        { key: "exit_strategy_history", label: "Exit Strategy" },
      ],
    },
    {
      id: "location",
      title: "Work Location & Commute",
      icon: MapPin,
      fields: [
        { key: "remote_policy_details", label: "Remote Policy" },
        { key: "typical_hours", label: "Typical Hours" },
        { key: "overtime_expectations", label: "Overtime" },
        { key: "weekend_work", label: "Weekend Work" },
        { key: "flexibility_level", label: "Flexibility" },
        { key: "location_centrality", label: "Centrality" },
        { key: "public_transport_access", label: "Public Transport", type: "list" },
        { key: "cab_policy", label: "Cab Policy" },
        { key: "airport_commute_time", label: "Airport Commute" },
        { key: "office_zone_type", label: "Office Zone" },
      ],
    },
    {
      id: "safety",
      title: "Safety & Wellbeing",
      icon: ShieldAlert,
      fields: [
        { key: "area_safety", label: "Area Safety" },
        { key: "safety_policies", label: "Safety Policies" },
        { key: "infrastructure_safety", label: "Infrastructure" },
        { key: "emergency_preparedness", label: "Emergency Prep" },
        { key: "leave_policy", label: "Leave Policy" },
        { key: "health_support", label: "Health Support" },
      ],
    },
    {
      id: "growth",
      title: "Career Growth & Learning",
      icon: GraduationCap,
      fields: [
        { key: "training_spend", label: "Training Spend" },
        { key: "onboarding_quality", label: "Onboarding" },
        { key: "learning_culture", label: "Learning Culture" },
        { key: "exposure_quality", label: "Exposure Quality" },
        { key: "mentorship_availability", label: "Mentorship" },
        { key: "internal_mobility", label: "Internal Mobility" },
        { key: "promotion_clarity", label: "Promotion Clarity" },
        { key: "tools_access", label: "Tools Access" },
        { key: "role_clarity", label: "Role Clarity" },
        { key: "early_ownership", label: "Early Ownership" },
        { key: "work_impact", label: "Work Impact" },
        { key: "execution_thinking_balance", label: "Execution vs Thinking" },
        { key: "automation_level", label: "Automation" },
        { key: "cross_functional_exposure", label: "Cross-functional Exposure" },
        { key: "skill_relevance", label: "Skill Relevance" },
        { key: "exit_opportunities", label: "Exit Opportunities" },
        { key: "global_exposure", label: "Global Exposure" },
        { key: "hiring_velocity", label: "Hiring Velocity", type: "list" },
        { key: "employee_turnover", label: "Employee Turnover" },
        { key: "avg_retention_tenure", label: "Avg Retention" },
      ],
    },
    {
      id: "brand",
      title: "Brand & Reputation",
      icon: Award,
      fields: [
        { key: "brand_value", label: "Brand Value" },
        { key: "brand_sentiment_score", label: "Sentiment" },
        { key: "external_recognition", label: "External Recognition" },
        { key: "network_strength", label: "Network Strength" },
        { key: "client_quality", label: "Client Quality" },
        { key: "company_maturity", label: "Company Maturity" },
      ],
    },
    {
      id: "comp",
      title: "Compensation & Benefits",
      icon: Gift,
      fields: [
        { key: "fixed_vs_variable_pay", label: "Pay Mix" },
        { key: "bonus_predictability", label: "Bonus Predictability" },
        { key: "esops_incentives", label: "ESOPs / Incentives" },
        { key: "family_health_insurance", label: "Family Insurance" },
        { key: "relocation_support", label: "Relocation Support" },
        { key: "lifestyle_benefits", label: "Lifestyle Benefits" },
      ],
    },
    {
      id: "digital",
      title: "Digital Presence & Ratings",
      icon: Star,
      fields: [
        { key: "website_url", label: "Website", type: "url" },
        { key: "linkedin_url", label: "LinkedIn", type: "url" },
        { key: "twitter_handle", label: "Twitter" },
        { key: "facebook_url", label: "Facebook", type: "url" },
        { key: "instagram_url", label: "Instagram", type: "url" },
        { key: "marketing_video_url", label: "Video", type: "video" },
        { key: "website_quality", label: "Website Quality" },
        { key: "website_rating", label: "Website Rating", type: "rating" },
        { key: "website_traffic_rank", label: "Traffic Rank" },
        { key: "social_media_followers", label: "Followers" },
        { key: "glassdoor_rating", label: "Glassdoor", type: "rating" },
        { key: "indeed_rating", label: "Indeed", type: "rating" },
        { key: "google_rating", label: "Google", type: "rating" },
      ],
    },
    {
      id: "contact",
      title: "Contact Information",
      icon: Mail,
      fields: [
        { key: "primary_contact_email", label: "Primary Email" },
        { key: "primary_phone_number", label: "Primary Phone" },
        { key: "contact_person_name", label: "Contact Person" },
        { key: "contact_person_title", label: "Title" },
        { key: "contact_person_email", label: "Contact Email" },
        { key: "contact_person_phone", label: "Contact Phone" },
      ],
    },
  ];
}
