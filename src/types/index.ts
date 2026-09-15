export interface ModuleItem {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  tagline: string;
  description: string;
  iconName: string;
  color: string;
  pastelBg?: string;
  badge: string;
  category?: string;
  features: string[];
  specs: {
    architecturalSeam: string;
    entitlementKey: string;
    auditLedgerEvents: string;
  };
  priceMonthly: number;
}

export interface AgenticWorkflowStep {
  id: string;
  stepNumber: number;
  name: string;
  moduleSlug: string;
  moduleName: string;
  agentRole: string;
  description: string;
  outputType: string;
}

export interface AgenticWorkflowItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  trigger: string;
  connectedModules: string[];
  steps: AgenticWorkflowStep[];
  businessImpact: string;
  verifiedLedgerHash: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  category: 'Workspace' | 'Database' | 'Communication' | 'AI / Analytics' | 'Financial & Cloud';
  protocol: string;
  iconName: string;
  status: 'Production Ready' | 'Native Connector' | 'Verified';
  description: string;
}

export interface LeadFormData {
  fullName: string;
  workEmail: string;
  companyName: string;
  companySize: string;
  selectedModules: string[];
  deploymentType: 'Cloud Run (Managed)' | 'On-Prem / Private GCP' | 'Hybrid Enterprise';
  message: string;
}
