import { ModuleItem, IntegrationItem, AgenticWorkflowItem } from '../types';

export const MODULES_LIST: ModuleItem[] = [
  {
    id: 'mod-agents',
    slug: 'agents',
    name: 'Autonomous Agent Workforce',
    shortName: 'Agent Workforce',
    tagline: 'Governed Multi-Agent Department Teams',
    description: 'Autonomous AI staff operating across departments with granular permissions, role clearances, and human-in-the-loop oversight.',
    iconName: 'Bot',
    color: '#38bdf8', // Sky Blue
    pastelBg: 'rgba(56, 189, 248, 0.15)',
    badge: 'Autonomous Ops',
    category: 'Workforce',
    features: [
      'Role-based autonomous agents with persistent memory',
      'Cross-departmental collaboration and task delegation',
      'Dynamic capability routing & tool invocation',
      'Cryptographic execution logging for every decision'
    ],
    specs: {
      architecturalSeam: 'src/modules/agents',
      entitlementKey: 'ENT_AGENT_WORKFORCE',
      auditLedgerEvents: 'AGENT_TASK_SPAWN, AGENT_DECISION, TOOL_INVOKE'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-agent-comms',
    slug: 'agent-comms',
    name: 'Agent Comms & Live Stream',
    shortName: 'Agent Comms',
    tagline: 'Telegram Bot, Voice & Live Dispatch',
    description: 'Real-time asynchronous messaging bus connecting autonomous agents with human operators via Telegram bots, webhooks, and live streams.',
    iconName: 'MessageSquareCode',
    color: '#f43f5e', // Rose
    pastelBg: 'rgba(244, 63, 94, 0.15)',
    badge: 'Real-Time Bus',
    category: 'Communications',
    features: [
      'Bidirectional Telegram Bot gateway for operators',
      'Interactive executive approval cards with 1-click actions',
      'TRESLE8 Live streaming telemetry & agent voice synthesis',
      'High-priority escalation routing to emergency channels'
    ],
    specs: {
      architecturalSeam: 'src/modules/agent-comms',
      entitlementKey: 'ENT_AGENT_COMMS_STREAM',
      auditLedgerEvents: 'COMMS_MSG_DISPATCH, TELEGRAM_ACTION, VOICE_STREAM'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-marketing-studio',
    slug: 'marketing-studio',
    name: 'Marketing Agent Team & Studio',
    shortName: 'Marketing Studio',
    tagline: 'Campaign Strategy, Generative Copy & Ad Spend',
    description: 'Full-funnel digital marketing department driven by specialist agents: market research, copy drafting, brand assets, and multi-channel budget optimization.',
    iconName: 'Megaphone',
    color: '#ec4899', // Pink
    pastelBg: 'rgba(236, 72, 153, 0.15)',
    badge: 'Growth Engine',
    category: 'Marketing',
    features: [
      'Autonomous campaign planner grounded in brand guidelines',
      'Generative copywriters for LinkedIn, Email, Twitter & Meta',
      'Multi-channel budget pacing & conversion analytics',
      'Executive approval gate before publishing live ads'
    ],
    specs: {
      architecturalSeam: 'src/modules/marketing-studio',
      entitlementKey: 'ENT_MARKETING_STUDIO',
      auditLedgerEvents: 'CAMPAIGN_CREATE, AD_SPEND_PULSE, COPY_DISPATCH'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-workflow',
    slug: 'workflow',
    name: 'Agentic Workflow Engine',
    shortName: 'Workflow Engine',
    tagline: 'Graph Orchestration & Human Approvals',
    description: 'Visual and programmatic state machine orchestrating complex business processes across all connected data sources, APIs, and agents.',
    iconName: 'Share2',
    color: '#a855f7', // Purple
    pastelBg: 'rgba(168, 85, 247, 0.15)',
    badge: 'Orchestration',
    category: 'Automation',
    features: [
      'Multi-step DAG execution connecting cross-module data',
      'Human-in-the-loop approval triggers with timeout policies',
      'Event-driven webhook listeners & temporal cron triggers',
      'Deterministic error retry & fallback compensation paths'
    ],
    specs: {
      architecturalSeam: 'src/modules/workflow',
      entitlementKey: 'ENT_WORKFLOW_GRAPH',
      auditLedgerEvents: 'WORKFLOW_INIT, STEP_EXEC, HUMAN_APPROVE'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-commerce-billing',
    slug: 'commerce-billing',
    name: 'Commerce & Billing Studio',
    shortName: 'Billing Studio',
    tagline: 'Invoices, Quotes, Subscriptions & Ledger Sync',
    description: 'Complete commercial operations suite: automated quote generation, pixel-perfect PDF invoice rendering, subscription cycles, and financial ledger audit trails.',
    iconName: 'Receipt',
    color: '#10b981', // Emerald
    pastelBg: 'rgba(16, 185, 129, 0.15)',
    badge: 'Financial Core',
    category: 'Finance',
    features: [
      'World-class styled PDF invoice and estimate generator',
      'Automated milestone billing & recurring subscriptions',
      'Direct sync with Stripe, banking APIs, and accounting software',
      'Cryptographic ledger receipt for every payment and refund'
    ],
    specs: {
      architecturalSeam: 'src/modules/commerce-billing',
      entitlementKey: 'ENT_COMMERCE_BILLING',
      auditLedgerEvents: 'INVOICE_CREATE, INVOICE_PDF_RENDER, PAYMENT_RECEIPT'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-compliance',
    slug: 'compliance-audit',
    name: 'Continuous Compliance & Audit OS',
    shortName: 'Compliance & Audit',
    tagline: 'POPIA, GDPR & ISO 27001 Automated Verification',
    description: 'Real-time compliance engine running continuous automated verification tests against business data, access logs, and tenant isolation policies.',
    iconName: 'ShieldCheck',
    color: '#0ea5e9', // Sky Cyan
    pastelBg: 'rgba(14, 165, 233, 0.15)',
    badge: 'Enterprise Core',
    category: 'Security & Governance',
    features: [
      'Pluggable regulatory framework packs (POPIA, GDPR, ISO 27001)',
      'Side-effect free pure audit logic engine',
      'Automated evidence collection from File Vault and DB',
      'Instant exportable regulatory compliance certificates'
    ],
    specs: {
      architecturalSeam: 'src/modules/compliance-audit',
      entitlementKey: 'ENT_COMPLIANCE_FULL',
      auditLedgerEvents: 'COMPLIANCE_SCAN, AUDIT_VERIFY, EVIDENCE_SNAPSHOT'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-file-vault',
    slug: 'file-vault',
    name: 'Encrypted File Vault & RAG',
    shortName: 'File Vault',
    tagline: 'Zero-Trust Storage & Vector Embeddings',
    description: 'Cryptographically partitioned document storage with automated OCR, vector chunking, and semantic embedding for enterprise agent intelligence.',
    iconName: 'HardDrive',
    color: '#f59e0b', // Amber
    pastelBg: 'rgba(245, 158, 11, 0.15)',
    badge: 'Knowledge Engine',
    category: 'Storage',
    features: [
      'Tenant-isolated AES-256 encrypted object storage',
      'Automated document pipeline: PDF OCR, chunking & embeddings',
      'Semantic document search with citation references',
      'Row-level security policies on every document access'
    ],
    specs: {
      architecturalSeam: 'src/modules/file-vault',
      entitlementKey: 'ENT_FILE_VAULT_RAG',
      auditLedgerEvents: 'FILE_UPLOAD, VECTOR_CHUNK, DOC_READ'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-knowledge',
    slug: 'knowledge-base',
    name: 'Knowledge Base (Second Brain)',
    shortName: 'Knowledge Base',
    tagline: 'Institutional Memory & Graph Synthesis',
    description: 'Dynamic neural repository synthesizing company SOPs, manuals, contracts, and meeting transcripts into unified organizational intelligence.',
    iconName: 'BookOpen',
    color: '#22c55e', // Green
    pastelBg: 'rgba(34, 197, 94, 0.15)',
    badge: 'AI Memory',
    category: 'Intelligence',
    features: [
      'Dynamic enterprise knowledge graph synthesis',
      'High-precision RAG context injection for agents',
      'Multi-source document syncing (Google Drive, Notion, Slack)',
      'Verification timestamps & knowledge decay detection'
    ],
    specs: {
      architecturalSeam: 'src/modules/knowledge-base',
      entitlementKey: 'ENT_KNOWLEDGE_VAULT',
      auditLedgerEvents: 'KB_INDEX, KB_QUERY_SYNTHESIS, GRAPH_MUTATE'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-resilience',
    slug: 'operational-resilience',
    name: 'Operational Resilience Radar',
    shortName: 'Resilience Radar',
    tagline: 'Real-Time Telemetry, SLOs & Failover Defense',
    description: 'Continuous infrastructure monitor tracking system health, API latencies, worker heartbeats, and autonomous failover strategies.',
    iconName: 'Activity',
    color: '#6366f1', // Indigo
    pastelBg: 'rgba(99, 102, 241, 0.15)',
    badge: 'Reliability',
    category: 'Operations',
    features: [
      'Real-time latency radar across global cloud endpoints',
      'Autonomous failover circuits for third-party LLM providers',
      'Service Level Objective (SLO) error budget tracking',
      'Automated incident triage and Telegram paging'
    ],
    specs: {
      architecturalSeam: 'src/modules/operational-resilience',
      entitlementKey: 'ENT_RESILIENCE_RADAR',
      auditLedgerEvents: 'HEARTBEAT_PULSE, FAILOVER_TRIGGER, SLO_BREACH'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-personal-ops',
    slug: 'personal-ops',
    name: 'Executive Personal Ops Command',
    shortName: 'Personal Ops',
    tagline: 'Priority Queue, Unified Approvals & Briefings',
    description: 'Personalized cockpit for founders and C-suite leaders to oversee all autonomous operations, review morning briefs, and clear approval bottlenecks.',
    iconName: 'LayoutDashboard',
    color: '#d946ef', // Fuchsia
    pastelBg: 'rgba(217, 70, 239, 0.15)',
    badge: 'Executive Capsule',
    category: 'Executive',
    features: [
      'Daily AI synthesized operational briefing & KPI digest',
      'Consolidated 1-tap approval queue across all modules',
      'Voice-to-action memo dispatcher for mobile leaders',
      'Clearance Level 4 encrypted executive capsule'
    ],
    specs: {
      architecturalSeam: 'src/modules/personal-ops',
      entitlementKey: 'ENT_PERSONAL_OPS',
      auditLedgerEvents: 'BRIEFING_GEN, APPROVAL_SIGN, MEMO_DISPATCH'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-ledger',
    slug: 'ledger',
    name: 'Cryptographic Execution Ledger',
    shortName: 'Execution Ledger',
    tagline: 'Immutable Append-Only Audit Chain',
    description: 'Centralized tamper-evident ledger cryptographically signing every governed agent invocation, data mutation, and financial event with SHA-256 hash chains.',
    iconName: 'Database',
    color: '#eab308', // Amber Yellow
    pastelBg: 'rgba(234, 179, 8, 0.15)',
    badge: 'Zero Trust',
    category: 'Security & Governance',
    features: [
      'SHA-256 merkle-tree hashing of every system action',
      'Tamper-evident audit chain exportable for regulatory review',
      'Real-time streaming ledger visualization with zero overhead',
      'Legally defensible digital witness certificates'
    ],
    specs: {
      architecturalSeam: 'src/modules/ledger',
      entitlementKey: 'ENT_EXEC_LEDGER',
      auditLedgerEvents: 'EVENT_APPEND, MERKLE_SEAL, LEDGER_AUDIT'
    },
    priceMonthly: 0
  },
  {
    id: 'mod-identity',
    slug: 'identity',
    name: 'Zero-Trust Identity & Tenancy',
    shortName: 'Identity & Access',
    tagline: 'Cryptographic Tenant Walls & RBAC Clearance',
    description: 'Zero-trust identity boundary enforcing rigorous multi-tenant data segregation, biometric MFA, enterprise OIDC SSO, and granular role permissions.',
    iconName: 'Users',
    color: '#818cf8', // Soft Indigo
    pastelBg: 'rgba(129, 140, 248, 0.15)',
    badge: 'Foundation',
    category: 'Security & Governance',
    features: [
      'Strict multi-tenant cryptographic wall preventing data bleed',
      'Enterprise SSO (Google Workspace, Okta, Azure AD OIDC)',
      'Level 1-4 Clearance hierarchy for confidential records',
      'Session anomaly detection & automatic token revocation'
    ],
    specs: {
      architecturalSeam: 'src/modules/identity',
      entitlementKey: 'ENT_IDENTITY_BASE',
      auditLedgerEvents: 'AUTH_LOGIN, RBAC_MUTATE, TENANT_VALIDATE'
    },
    priceMonthly: 0
  }
];

export const AGENTIC_WORKFLOWS_LIST: AgenticWorkflowItem[] = [
  {
    id: 'wf-invoice-reconciliation',
    slug: 'invoice-reconciliation',
    title: 'Automated Invoice Generation & Ledger Attestation',
    category: 'Finance & Compliance',
    description: 'When a client project milestone is marked complete, autonomous agents cross-reference agreed contract rates in File Vault, generate a pixel-perfect PDF invoice, request executive sign-off, and write an immutable hash to the Ledger.',
    trigger: 'Milestone Completion Webhook / Stripe Event',
    connectedModules: ['Commerce & Billing', 'File Vault & RAG', 'Agent Comms', 'Execution Ledger'],
    businessImpact: 'Zero billing leakage, instant PDF generation, and continuous audit readiness with no manual data entry.',
    verifiedLedgerHash: '0x8f4c2e71...99a41b2',
    steps: [
      {
        id: 's1',
        stepNumber: 1,
        name: 'Contract Retrieval & OCR',
        moduleSlug: 'file-vault',
        moduleName: 'Encrypted File Vault & RAG',
        agentRole: 'Document Intelligence Agent',
        description: 'Pulls the signed client Master Services Agreement, extracts agreed hourly rates and milestone payment schedules via vector search.',
        outputType: 'Parsed Contract Terms (JSON)'
      },
      {
        id: 's2',
        stepNumber: 2,
        name: 'Line-Item Calculation & Tax Verification',
        moduleSlug: 'commerce-billing',
        moduleName: 'Commerce & Billing Studio',
        agentRole: 'Billing Reconciliation Agent',
        description: 'Matches logged billable hours and deliverables against rate caps, calculates VAT/GST, and compiles invoice line items.',
        outputType: 'Verified Invoice Draft'
      },
      {
        id: 's3',
        stepNumber: 3,
        name: 'Executive 1-Click Sign-Off',
        moduleSlug: 'agent-comms',
        moduleName: 'Agent Comms & Live Stream',
        agentRole: 'Telegram Operations Bot',
        description: 'Dispatches an interactive invoice preview card to the Finance Director on Telegram with [Approve & Send] buttons.',
        outputType: 'Digital Cryptographic Signature'
      },
      {
        id: 's4',
        stepNumber: 4,
        name: 'PDF Rendering & Immutable Ledger Seal',
        moduleSlug: 'ledger',
        moduleName: 'Cryptographic Execution Ledger',
        agentRole: 'Governance & Witness Agent',
        description: 'Renders the final branded PDF invoice, dispatches it to the client via email, and appends a SHA-256 seal to the ledger.',
        outputType: 'Sealed Ledger Receipt & Sent PDF'
      }
    ]
  },
  {
    id: 'wf-marketing-campaign',
    slug: 'marketing-campaign',
    title: 'Governed Multi-Agent Campaign Launch',
    category: 'Growth & Marketing',
    description: 'Transforms a brief into high-performing multi-channel campaigns. Specialist agents research target demographics, draft on-brand copy, allocate ad budgets, and await human approval before publishing.',
    trigger: 'New Campaign Brief in Marketing Studio',
    connectedModules: ['Knowledge Base', 'Marketing Studio', 'Agent Workforce', 'Personal Ops'],
    businessImpact: 'Reduces campaign launch cycle from 14 days to 4 hours with strict adherence to brand guidelines.',
    verifiedLedgerHash: '0x17d983e4...b5c82a1',
    steps: [
      {
        id: 's1',
        stepNumber: 1,
        name: 'Knowledge Base Persona & Voice Ingestion',
        moduleSlug: 'knowledge-base',
        moduleName: 'Knowledge Base (Second Brain)',
        agentRole: 'Brand Identity Agent',
        description: 'Queries institutional knowledge for audience personas, tone-of-voice constraints, and historical conversion benchmarks.',
        outputType: 'Brand Context Blueprint'
      },
      {
        id: 's2',
        stepNumber: 2,
        name: 'Multi-Channel Asset Generation',
        moduleSlug: 'marketing-studio',
        moduleName: 'Marketing Agent Team & Studio',
        agentRole: 'Copy & Media Generation Agent',
        description: 'Drafts LinkedIn posts, newsletters, Google Search headlines, and social ad variations tailored to the audience.',
        outputType: 'Omni-channel Creative Suite'
      },
      {
        id: 's3',
        stepNumber: 3,
        name: 'Executive Review in Personal Ops',
        moduleSlug: 'personal-ops',
        moduleName: 'Executive Personal Ops Command',
        agentRole: 'Executive Concierge Agent',
        description: 'Surfaces creative assets, proposed ad spend ($35,000), and projected ROI directly in the executive command capsule.',
        outputType: 'Executive Budget Approval'
      },
      {
        id: 's4',
        stepNumber: 4,
        name: 'Campaign Broadcast & Live Telemetry',
        moduleSlug: 'agents',
        moduleName: 'Autonomous Agent Workforce',
        agentRole: 'Campaign Orchestrator Agent',
        description: 'Publishes approved ads via connected APIs and starts real-time pacing telemetry to prevent budget overruns.',
        outputType: 'Live Campaign & Telemetry Stream'
      }
    ]
  },
  {
    id: 'wf-compliance-audit',
    slug: 'compliance-audit',
    title: 'Continuous POPIA & ISO 27001 Verification',
    category: 'Security & Governance',
    description: 'Autonomous security bots continuously audit multi-tenant databases, employee access records, and encryption keys, generating proof certificates that guarantee compliance.',
    trigger: 'Continuous Hourly Heartbeat / Data Schema Change',
    connectedModules: ['Compliance & Audit OS', 'Identity & Access', 'File Vault', 'Execution Ledger'],
    businessImpact: 'Eliminates compliance panic; audits are completed in real time with 100% automated verifiable proof.',
    verifiedLedgerHash: '0x33e507b9...fa8409c',
    steps: [
      {
        id: 's1',
        stepNumber: 1,
        name: 'Tenant Boundary & RBAC Scan',
        moduleSlug: 'identity',
        moduleName: 'Zero-Trust Identity & Tenancy',
        agentRole: 'Access Sentry Agent',
        description: 'Verifies that zero cross-tenant data leaks exist, audits privileged role assignments, and flags dormant API tokens.',
        outputType: 'Identity Boundary Validation Report'
      },
      {
        id: 's2',
        stepNumber: 2,
        name: 'Evidence File Integrity Check',
        moduleSlug: 'file-vault',
        moduleName: 'Encrypted File Vault & RAG',
        agentRole: 'Vault Integrity Agent',
        description: 'Validates AES-256 key rotation and verifies that all sensitive client files have current, tamper-evident checksums.',
        outputType: 'Cryptographic Checksum Manifest'
      },
      {
        id: 's3',
        stepNumber: 3,
        name: 'Automated 42-Point Framework Evaluation',
        moduleSlug: 'compliance-audit',
        moduleName: 'Continuous Compliance & Audit OS',
        agentRole: 'Regulatory Compliance Engine',
        description: 'Executes automated test suites across POPIA Section 19 and ISO 27001 Annex A controls, generating proof artifacts.',
        outputType: 'Compliance Conformance Scorecard'
      },
      {
        id: 's4',
        stepNumber: 4,
        name: 'Execution Ledger Attestation',
        moduleSlug: 'ledger',
        moduleName: 'Cryptographic Execution Ledger',
        agentRole: 'Immutable Witness Agent',
        description: 'Signs and records the audit batch hash on the immutable ledger, making proof available for regulators.',
        outputType: 'Signed ISO/POPIA Certificate'
      }
    ]
  },
  {
    id: 'wf-incident-failover',
    slug: 'incident-failover',
    title: 'Autonomous Incident Triage & Zero-Downtime Failover',
    category: 'Operational Resilience',
    description: 'When an external API or LLM provider experiences latency degradation, the Resilience Radar detects the bottleneck, reroutes traffic to backup models, and pages the on-call team with diagnostic telemetry.',
    trigger: 'Resilience Radar Latency Spike (>300ms SLO Breach)',
    connectedModules: ['Operational Resilience', 'Agent Comms', 'Workflow Engine', 'Execution Ledger'],
    businessImpact: 'Maintains 99.99% system availability with automated failover before end-users experience disruption.',
    verifiedLedgerHash: '0x49a2176c...d81093e',
    steps: [
      {
        id: 's1',
        stepNumber: 1,
        name: 'SLO Breach Detection',
        moduleSlug: 'operational-resilience',
        moduleName: 'Operational Resilience Radar',
        agentRole: 'Health Telemetry Agent',
        description: 'Monitors endpoint latencies across US/EU/ZA nodes; flags a 450ms degradation on primary LLM inference pipeline.',
        outputType: 'SLO Violation Alert'
      },
      {
        id: 's2',
        stepNumber: 2,
        name: 'Dynamic Traffic Circuit Switch',
        moduleSlug: 'workflow',
        moduleName: 'Agentic Workflow Engine',
        agentRole: 'Circuit Breaker Agent',
        description: 'Gracefully switches live query traffic to redundant secondary model on Google Cloud Run with zero dropped requests.',
        outputType: 'Circuit Route Rerouted'
      },
      {
        id: 's3',
        stepNumber: 3,
        name: 'Telegram Incident Broadcast',
        moduleSlug: 'agent-comms',
        moduleName: 'Agent Comms & Live Stream',
        agentRole: 'Incident Comms Bot',
        description: 'Sends real-time telemetry graphs, root-cause diagnostics, and failover status to the engineering Telegram channel.',
        outputType: 'Incident Dispatch Notification'
      },
      {
        id: 's4',
        stepNumber: 4,
        name: 'Incident Event Sealed in Ledger',
        moduleSlug: 'ledger',
        moduleName: 'Cryptographic Execution Ledger',
        agentRole: 'System Witness Agent',
        description: 'Records outage start time, mitigation latency (1.2s), and recovered state into the immutable execution ledger.',
        outputType: 'Post-Mortem Ledger Seal'
      }
    ]
  }
];

export const INTEGRATIONS_LIST: IntegrationItem[] = [
  {
    id: 'int-google-drive',
    name: 'Google Workspace & Drive',
    category: 'Workspace',
    protocol: 'OAuth2 / Drive REST API v3',
    iconName: 'HardDrive',
    status: 'Native Connector',
    description: 'Bi-directional document synchronization for instant File Vault indexing and automatic knowledge graph synthesis.'
  },
  {
    id: 'int-telegram',
    name: 'Telegram Enterprise Gateway',
    category: 'Communication',
    protocol: 'MTProto / Webhooks TLS 1.3',
    iconName: 'Send',
    status: 'Native Connector',
    description: 'Secure executive channel for instant approval cards, priority alerts, and mobile voice-to-action agent commands.'
  },
  {
    id: 'int-supabase',
    name: 'Supabase Postgres & Auth',
    category: 'Database',
    protocol: 'PostgREST / Realtime WebSockets',
    iconName: 'Zap',
    status: 'Native Connector',
    description: 'Zero-trust relational database backplane with cryptographically partitioned row-level security (RLS) policies.'
  },
  {
    id: 'int-gcp-cloudrun',
    name: 'Google Cloud Run & Vertex AI',
    category: 'AI / Analytics',
    protocol: 'gRPC / HTTP/2 Serverless',
    iconName: 'Cloud',
    status: 'Native Connector',
    description: 'Scalable containerized runtime executing autonomous agents, semantic vector searches, and custom ML micro-tasks.'
  },
  {
    id: 'int-financial-billing',
    name: 'Stripe & Financial Webhooks',
    category: 'Financial & Cloud',
    protocol: 'REST / Signed Webhooks',
    iconName: 'Receipt',
    status: 'Native Connector',
    description: 'Payment reconciliation and recurring billing pipeline syncing invoice events directly with the Execution Ledger.'
  },
  {
    id: 'int-live-stream',
    name: 'TRESLE8 Live Audio & Video Bus',
    category: 'Communication',
    protocol: 'WebRTC / Low-Latency HLS',
    iconName: 'Activity',
    status: 'Production Ready',
    description: 'Real-time telemetry streaming and voice communication bus connecting remote field operators with the central OS.'
  }
];

