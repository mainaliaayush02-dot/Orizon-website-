export interface NavItem {
  name: string;
  href: string;
  children?: { name: string; href: string; description?: string }[];
}

export interface ConsultingPractice {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  abstract: string;
  challenges: { symptom: string; rootCause: string }[];
  specializations: { title: string; description: string }[];
  targetOutcomes: string[];
  relatedEngagementSlugs: string[];
}

export interface ProjectManagementDomain {
  number: string;
  title: string;
  summary: string;
  scope: string;
  deliverables: string[];
}

export interface IndustrySector {
  slug: string;
  name: string;
  economicContext: string;
  challenges: string[];
  capabilitiesRequired: string[];
  relevantPractices: string[];
  relevantProductSlugs?: string[];
  selectedEngagementSlugs: string[];
}

export interface ProductGrowthSystem {
  slug: string;
  title: string;
  sector: string;
  problemAddressed: string;
  layers: { number: string; title: string; description: string }[];
  methodology: string;
  targetOutcomes: string[];
  relatedEngagementSlugs: string[];
}

export interface EngagementCaseStudy {
  slug: string;
  clientName: string;
  sectorSlug: string;
  title: string;
  executiveSummary: string;
  background: string;
  challenge: string;
  objectives: string[];
  orizonRole: string;
  solutionArchitecture: string;
  execution: string;
  verifiedOutcomes: string[];
  isPublished: boolean;
}

export interface TeamMember {
  name: string;
  surname?: string;
  designation: string;
  credentials?: string;
  bio: string;
  focusAreas: string[];
  isPublished: boolean;
}

export interface InstitutionalPartner {
  name: string;
  partnerType: 'AI & Technology' | 'Video & Production' | 'Legal Advisory' | 'Finance & Accounting';
  capabilitySummary: string;
  territory: string;
}

export interface DiagnosticStep {
  number: string;
  stage: string;
  title: string;
  description: string;
}

export interface HowWeWorkStep {
  step: string;
  stage: string;
  description: string;
  keyInputs: string[];
  deliverables: string[];
}

