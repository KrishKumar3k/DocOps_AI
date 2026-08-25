export type ScreenType =
  | 'overview'
  | 'documents'
  | 'analysis'
  | 'requirements'
  | 'risks'
  | 'evidence'
  | 'actions'
  | 'workflows'
  | 'ask'
  | 'analytics'
  | 'settings';

export type ConfidenceLevel = 'Verified' | 'Inferred' | 'Uncertain';

export type DocumentStatus = 'Analyzed' | 'Needs Review' | 'Processing' | 'Draft' | 'Flagged';

export interface DocumentItem {
  id: string;
  name: string;
  category: 'Tender' | 'Contract' | 'Policy' | 'Procurement' | 'Grant' | 'SOP' | 'Regulation';
  type: 'PDF' | 'DOCX' | 'XLSX';
  size: string;
  status: DocumentStatus;
  requirementsCount: number;
  risksCount: number;
  conflictsCount: number;
  readinessScore: number;
  uploadedAt: string;
  author: string;
  pagesCount: number;
  summary: string;
  tags: string[];
}

export type RequirementStatus = 'Satisfied' | 'Evidence Missing' | 'Needs Review' | 'Partial';

export interface RequirementItem {
  id: string;
  documentId: string;
  docTitle: string;
  code: string;
  title: string;
  category: 'Technical' | 'Financial' | 'Legal' | 'Compliance' | 'Operational' | 'Security';
  status: RequirementStatus;
  confidence: ConfidenceLevel;
  confidenceScore: number;
  sourcePage: number;
  sourceExcerpt: string;
  evidenceAttached?: string;
  evidenceMatchScore?: number;
  gapDescription?: string;
  mandatory: boolean;
  penaltyRisk?: string;
}

export type RiskSeverity = 'Critical' | 'High' | 'Medium' | 'Low';

export interface RiskItem {
  id: string;
  documentId: string;
  docTitle: string;
  title: string;
  category: 'Legal Liability' | 'Timeline Discrepancy' | 'Financial Penalty' | 'Regulatory Non-Compliance' | 'Scope Ambiguity';
  severity: RiskSeverity;
  sourcePage: number;
  sourceExcerpt: string;
  aiAssessment: string;
  recommendedAction: string;
  status: 'Open' | 'Mitigated' | 'Accepted';
}

export interface ConflictItem {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium';
  docA: string;
  sourceAPage: number;
  sourceAExcerpt: string;
  docB: string;
  sourceBPage: number;
  sourceBExcerpt: string;
  aiAssessment: string;
  recommendedAction: string;
  status: 'Unresolved' | 'Resolved' | 'In Review';
  resolutionNotes?: string;
}

export type ActionStatus = 'To Do' | 'In Progress' | 'Under Review' | 'Completed';
export type ActionPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  documentId: string;
  docTitle: string;
  category: string;
  priority: ActionPriority;
  status: ActionStatus;
  assignee: {
    name: string;
    email: string;
    avatar: string;
    role: string;
  };
  dueDate: string;
  createdAt: string;
  linkedRequirementId?: string;
  linkedRiskId?: string;
}

export interface EvidenceItem {
  id: string;
  title: string;
  fileType: string;
  size: string;
  verifiedStatus: 'Verified' | 'Expiring Soon' | 'Under Audit' | 'Missing';
  uploadedAt: string;
  linkedRequirementCodes: string[];
  matchConfidence: number;
  expiryDate?: string;
  issuer: string;
}

export interface WorkflowNode {
  id: string;
  label: string;
  type: 'trigger' | 'ai_extract' | 'risk_check' | 'human_review' | 'export_action';
  description: string;
  status: 'completed' | 'active' | 'pending' | 'failed';
  config: {
    assigneeRole?: string;
    confidenceThreshold?: number;
    autoNotify?: boolean;
    requiredApprovals?: number;
  };
}

export interface WorkflowItem {
  id: string;
  name: string;
  description: string;
  triggerEvent: string;
  status: 'Active' | 'Draft' | 'Paused';
  runsCount: number;
  lastRun: string;
  successRate: number;
  nodes: WorkflowNode[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  documentCitations?: {
    docName: string;
    page: number;
    excerpt: string;
    confidence: number;
  }[];
  isStreaming?: boolean;
  confidence?: ConfidenceLevel;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  read: boolean;
  targetScreen?: ScreenType;
  targetId?: string;
}
