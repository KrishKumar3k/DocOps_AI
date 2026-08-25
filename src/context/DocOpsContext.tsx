import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  ScreenType,
  DocumentItem,
  RequirementItem,
  RiskItem,
  ConflictItem,
  ActionItem,
  EvidenceItem,
  WorkflowItem,
  ChatMessage,
  NotificationItem,
  ActionStatus,
  RequirementStatus,
} from '../types';
import {
  INITIAL_DOCUMENTS,
  INITIAL_REQUIREMENTS,
  INITIAL_RISKS,
  INITIAL_CONFLICTS,
  INITIAL_ACTIONS,
  INITIAL_EVIDENCE,
  INITIAL_WORKFLOWS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_NOTIFICATIONS,
} from '../data/initialData';

interface CitationModalState {
  isOpen: boolean;
  docName: string;
  page: number;
  excerpt: string;
  confidence?: number;
  category?: string;
  notes?: string;
}

interface ToastInfo {
  id: string;
  title: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface DocOpsContextType {
  currentScreen: ScreenType;
  setCurrentScreen: (s: ScreenType) => void;
  selectedDocumentId: string;
  setSelectedDocumentId: (id: string) => void;
  
  // Data entities
  documents: DocumentItem[];
  requirements: RequirementItem[];
  risks: RiskItem[];
  conflicts: ConflictItem[];
  actions: ActionItem[];
  evidenceList: EvidenceItem[];
  workflows: WorkflowItem[];
  chatMessages: ChatMessage[];
  notifications: NotificationItem[];
  
  // Entity actions
  uploadDocument: (file: { name: string; category: DocumentItem['category']; size: string }) => Promise<void>;
  deleteDocument: (id: string) => void;
  reanalyzeDocument: (id: string) => void;
  
  updateRequirementStatus: (id: string, status: RequirementStatus) => void;
  attachEvidenceToRequirement: (reqId: string, evidenceTitle: string) => void;
  
  updateRiskStatus: (id: string, status: 'Open' | 'Mitigated' | 'Accepted') => void;
  resolveConflict: (id: string, resolutionNotes: string) => void;
  
  addAction: (action: Omit<ActionItem, 'id' | 'createdAt'>) => void;
  updateActionStatus: (id: string, status: ActionStatus) => void;
  deleteAction: (id: string) => void;
  
  uploadEvidenceItem: (item: Omit<EvidenceItem, 'id' | 'uploadedAt'>) => void;
  deleteEvidenceItem: (id: string) => void;
  
  triggerWorkflowRun: (wfId: string) => void;
  
  sendChatMessage: (text: string) => void;
  clearChat: () => void;
  
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  
  // Modals & Drawers
  citationModal: CitationModalState;
  openCitationModal: (data: Omit<CitationModalState, 'isOpen'>) => void;
  closeCitationModal: () => void;
  
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
  
  isNewActionModalOpen: boolean;
  setIsNewActionModalOpen: (open: boolean) => void;
  
  isGlobalSearchOpen: boolean;
  setIsGlobalSearchOpen: (open: boolean) => void;
  
  isNotificationsDrawerOpen: boolean;
  setIsNotificationsDrawerOpen: (open: boolean) => void;
  
  isExportModalOpen: boolean;
  setIsExportModalOpen: (open: boolean) => void;
  
  // Global search query
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  
  // Computed stats
  overallReadinessScore: number;
  stats: {
    totalDocs: number;
    totalReqs: number;
    satisfiedReqs: number;
    missingEvidenceCount: number;
    openActions: number;
    criticalActions: number;
    openRisks: number;
    criticalRisks: number;
    unresolvedConflicts: number;
  };
  
  // Toast notifications
  toasts: ToastInfo[];
  showToast: (title: string, type?: ToastInfo['type']) => void;
  removeToast: (id: string) => void;
}

const DocOpsContext = createContext<DocOpsContextType | undefined>(undefined);

export const DocOpsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('overview');
  const [selectedDocumentId, setSelectedDocumentId] = useState<string>('doc-1');
  
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [requirements, setRequirements] = useState<RequirementItem[]>(INITIAL_REQUIREMENTS);
  const [risks, setRisks] = useState<RiskItem[]>(INITIAL_RISKS);
  const [conflicts, setConflicts] = useState<ConflictItem[]>(INITIAL_CONFLICTS);
  const [actions, setActions] = useState<ActionItem[]>(INITIAL_ACTIONS);
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(INITIAL_EVIDENCE);
  const [workflows, setWorkflows] = useState<WorkflowItem[]>(INITIAL_WORKFLOWS);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  
  const [searchQuery, setSearchQuery] = useState('');
  
  const [citationModal, setCitationModal] = useState<CitationModalState>({
    isOpen: false,
    docName: '',
    page: 1,
    excerpt: '',
  });
  
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isNewActionModalOpen, setIsNewActionModalOpen] = useState(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  const [isNotificationsDrawerOpen, setIsNotificationsDrawerOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = (title: string, type: ToastInfo['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openCitationModal = (data: Omit<CitationModalState, 'isOpen'>) => {
    setCitationModal({ ...data, isOpen: true });
  };

  const closeCitationModal = () => {
    setCitationModal((prev) => ({ ...prev, isOpen: false }));
  };

  // Upload simulation
  const uploadDocument = async (file: { name: string; category: DocumentItem['category']; size: string }) => {
    const newDocId = `doc-${Date.now()}`;
    const newDoc: DocumentItem = {
      id: newDocId,
      name: file.name,
      category: file.category,
      type: file.name.endsWith('.docx') ? 'DOCX' : 'PDF',
      size: file.size,
      status: 'Processing',
      requirementsCount: 0,
      risksCount: 0,
      conflictsCount: 0,
      readinessScore: 0,
      uploadedAt: 'Just now',
      author: 'Krish Sharma',
      pagesCount: Math.floor(Math.random() * 40) + 12,
      summary: 'Extracting clauses, requirements, and compliance parameters using OCR & LLM reasoning...',
      tags: [file.category, 'New Ingestion'],
    };

    setDocuments((prev) => [newDoc, ...prev]);
    showToast(`Uploaded "${file.name}". AI extraction started.`, 'info');

    // Simulate AI pipeline progression
    setTimeout(() => {
      const generatedReqCount = Math.floor(Math.random() * 15) + 10;
      const generatedRiskCount = Math.floor(Math.random() * 3);
      const generatedScore = Math.floor(Math.random() * 30) + 65;

      setDocuments((prev) =>
        prev.map((d) =>
          d.id === newDocId
            ? {
                ...d,
                status: 'Analyzed',
                requirementsCount: generatedReqCount,
                risksCount: generatedRiskCount,
                conflictsCount: 0,
                readinessScore: generatedScore,
                summary: `Successfully parsed ${d.pagesCount} pages. Identified ${generatedReqCount} critical requirements, ${generatedRiskCount} potential risks, and verified standard compliance clauses.`,
              }
            : d
        )
      );

      // Add dummy requirement for this new doc
      const newReq: RequirementItem = {
        id: `req-${Date.now()}`,
        documentId: newDocId,
        docTitle: file.name,
        code: 'GEN-01',
        title: 'Executive Compliance & Indemnification Acknowledgment',
        category: 'Legal',
        status: 'Needs Review',
        confidence: 'Verified',
        confidenceScore: 92,
        sourcePage: 2,
        sourceExcerpt: 'Authorized representative must sign and deliver formal non-disclosure and compliance affirmation within 5 business days.',
        mandatory: true,
        gapDescription: 'Requires signature from authorized corporate officer.',
      };

      setRequirements((prev) => [newReq, ...prev]);

      // Add Notification
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Document Analysis Complete',
        message: `"${file.name}" has been indexed with ${generatedReqCount} extracted requirements.`,
        timestamp: 'Just now',
        type: 'success',
        read: false,
        targetScreen: 'documents',
        targetId: newDocId,
      };
      setNotifications((prev) => [newNotif, ...prev]);
      showToast(`AI analysis completed for "${file.name}"!`, 'success');
    }, 3000);
  };

  const deleteDocument = (id: string) => {
    const docToDelete = documents.find((d) => d.id === id);
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    setRequirements((prev) => prev.filter((r) => r.documentId !== id));
    setRisks((prev) => prev.filter((r) => r.documentId !== id));
    showToast(`Deleted document "${docToDelete?.name || id}".`, 'info');
  };

  const reanalyzeDocument = (id: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'Processing' } : d))
    );
    showToast('Re-analyzing document with latest model...', 'info');
    setTimeout(() => {
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: 'Analyzed' } : d))
      );
      showToast('Document re-analysis completed.', 'success');
    }, 2000);
  };

  const updateRequirementStatus = (id: string, status: RequirementStatus) => {
    setRequirements((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    showToast(`Requirement status updated to "${status}".`, 'info');
  };

  const attachEvidenceToRequirement = (reqId: string, evidenceTitle: string) => {
    setRequirements((prev) =>
      prev.map((r) =>
        r.id === reqId
          ? {
              ...r,
              status: 'Satisfied',
              evidenceAttached: evidenceTitle,
              evidenceMatchScore: 98,
              gapDescription: 'Verified with uploaded evidence attachment.',
            }
          : r
      )
    );
    showToast(`Evidence "${evidenceTitle}" linked successfully!`, 'success');
  };

  const updateRiskStatus = (id: string, status: 'Open' | 'Mitigated' | 'Accepted') => {
    setRisks((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    showToast(`Risk status updated to "${status}".`, 'info');
  };

  const resolveConflict = (id: string, resolutionNotes: string) => {
    setConflicts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'Resolved', resolutionNotes } : c
      )
    );
    showToast('Conflict marked as Resolved.', 'success');
  };

  const addAction = (actionData: Omit<ActionItem, 'id' | 'createdAt'>) => {
    const newAction: ActionItem = {
      ...actionData,
      id: `act-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setActions((prev) => [newAction, ...prev]);
    showToast('Action item created successfully.', 'success');
  };

  const updateActionStatus = (id: string, status: ActionStatus) => {
    setActions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    showToast(`Action updated to "${status}".`, 'info');
  };

  const deleteAction = (id: string) => {
    setActions((prev) => prev.filter((a) => a.id !== id));
    showToast('Action deleted.', 'info');
  };

  const uploadEvidenceItem = (item: Omit<EvidenceItem, 'id' | 'uploadedAt'>) => {
    const newEvidence: EvidenceItem = {
      ...item,
      id: `evi-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    setEvidenceList((prev) => [newEvidence, ...prev]);
    showToast(`Uploaded evidence "${item.title}".`, 'success');
  };

  const deleteEvidenceItem = (id: string) => {
    setEvidenceList((prev) => prev.filter((e) => e.id !== id));
    showToast('Evidence removed.', 'info');
  };

  const triggerWorkflowRun = (wfId: string) => {
    setWorkflows((prev) =>
      prev.map((wf) => {
        if (wf.id === wfId) {
          return {
            ...wf,
            runsCount: wf.runsCount + 1,
            lastRun: 'Just now',
            nodes: wf.nodes.map((n, idx) => ({
              ...n,
              status: idx === 0 ? 'completed' : idx === 1 ? 'completed' : idx === 2 ? 'active' : 'pending',
            })),
          };
        }
        return wf;
      })
    );
    showToast('Workflow execution triggered.', 'info');

    // Simulate completion
    setTimeout(() => {
      setWorkflows((prev) =>
        prev.map((wf) => {
          if (wf.id === wfId) {
            return {
              ...wf,
              nodes: wf.nodes.map((n) => ({ ...n, status: 'completed' })),
            };
          }
          return wf;
        })
      );
      showToast('Workflow completed successfully.', 'success');
    }, 4000);
  };

  const sendChatMessage = (userText: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userText,
    };

    setChatMessages((prev) => [...prev, userMsg]);

    // AI response simulation with evidence grounding
    setTimeout(() => {
      let replyText = `Based on your query regarding "${userText}", I analyzed the active document corpus. `;
      let citations = [
        {
          docName: 'National Infrastructure Tender 2026',
          page: 14,
          excerpt: 'Clause 4.2: All specifications and compliance certificates must be submitted with digital cryptographic signatures.',
          confidence: 95,
        },
      ];

      if (userText.toLowerCase().includes('risk') || userText.toLowerCase().includes('penalty')) {
        replyText = `### Key Risk & Penalty Clauses Identified:\n\n1. **Liquidated Damages (Section 19.4)**: 1.5% daily delay penalty without a standard aggregate cap.\n2. **Uptime Deficit (Section 12.3)**: $5,000/hour downtime fee below 99.98% availability threshold.\n3. **Bank Guarantee Timing**: 5% performance bond due within 14 calendar days of notification.`;
        citations = [
          {
            docName: 'National Infrastructure Tender 2026',
            page: 63,
            excerpt: 'Section 19.4: Delay in completion of Phase 2 shall attract liquidated damages at the rate of 1.5% per calendar day of total project cost, with no maximum cap.',
            confidence: 98,
          },
          {
            docName: 'National Infrastructure Tender 2026',
            page: 42,
            excerpt: 'Section 12.3: Unexcused SOC downtime below 99.98% shall incur penalty fee of $5,000 per hour or pro-rata fraction thereof.',
            confidence: 96,
          },
        ];
      } else if (userText.toLowerCase().includes('insurance') || userText.toLowerCase().includes('liability')) {
        replyText = `### Insurance & Liability Analysis:\n\n- **Cyber Policy Endorsement**: Clause 8.2 requires engagement of pre-approved incident response vendor within 6 hours.\n- **Vendor Liability Mismatch**: Upstream MSA currently omits mutual liability limitation on IP claims.`;
        citations = [
          {
            docName: 'Commercial Cyber & General Liability Insurance',
            page: 34,
            excerpt: 'Endorsement Clause 8.2 requires pre-approved incident response panel engagement within 6 hours of discovery.',
            confidence: 91,
          },
        ];
      }

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: replyText,
        confidence: 'Verified',
        documentCitations: citations,
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  const clearChat = () => {
    setChatMessages([INITIAL_CHAT_MESSAGES[0]]);
    showToast('Chat history cleared.', 'info');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read.', 'info');
  };

  // Computed statistics
  const stats = useMemo(() => {
    const totalDocs = documents.length;
    const totalReqs = requirements.length;
    const satisfiedReqs = requirements.filter((r) => r.status === 'Satisfied').length;
    const missingEvidenceCount = requirements.filter((r) => r.status === 'Evidence Missing').length;
    const openActions = actions.filter((a) => a.status !== 'Completed').length;
    const criticalActions = actions.filter((a) => a.priority === 'Critical' && a.status !== 'Completed').length;
    const openRisks = risks.filter((r) => r.status === 'Open').length;
    const criticalRisks = risks.filter((r) => r.severity === 'Critical' && r.status === 'Open').length;
    const unresolvedConflicts = conflicts.filter((c) => c.status === 'Unresolved').length;

    return {
      totalDocs,
      totalReqs,
      satisfiedReqs,
      missingEvidenceCount,
      openActions,
      criticalActions,
      openRisks,
      criticalRisks,
      unresolvedConflicts,
    };
  }, [documents, requirements, actions, risks, conflicts]);

  const overallReadinessScore = useMemo(() => {
    if (requirements.length === 0) return 0;
    const satisfiedWeight = requirements.filter((r) => r.status === 'Satisfied').length * 1.0;
    const reviewWeight = requirements.filter((r) => r.status === 'Needs Review').length * 0.5;
    const riskDeductions = risks.filter((r) => r.status === 'Open' && r.severity === 'Critical').length * 5;
    const conflictDeductions = conflicts.filter((c) => c.status === 'Unresolved').length * 8;

    const baseScore = Math.round(((satisfiedWeight + reviewWeight) / requirements.length) * 100);
    const finalScore = Math.max(10, Math.min(100, baseScore - riskDeductions - conflictDeductions));
    return finalScore;
  }, [requirements, risks, conflicts]);

  return (
    <DocOpsContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        selectedDocumentId,
        setSelectedDocumentId,
        documents,
        requirements,
        risks,
        conflicts,
        actions,
        evidenceList,
        workflows,
        chatMessages,
        notifications,
        uploadDocument,
        deleteDocument,
        reanalyzeDocument,
        updateRequirementStatus,
        attachEvidenceToRequirement,
        updateRiskStatus,
        resolveConflict,
        addAction,
        updateActionStatus,
        deleteAction,
        uploadEvidenceItem,
        deleteEvidenceItem,
        triggerWorkflowRun,
        sendChatMessage,
        clearChat,
        markNotificationRead,
        markAllNotificationsRead,
        citationModal,
        openCitationModal,
        closeCitationModal,
        isUploadModalOpen,
        setIsUploadModalOpen,
        isNewActionModalOpen,
        setIsNewActionModalOpen,
        isGlobalSearchOpen,
        setIsGlobalSearchOpen,
        isNotificationsDrawerOpen,
        setIsNotificationsDrawerOpen,
        isExportModalOpen,
        setIsExportModalOpen,
        searchQuery,
        setSearchQuery,
        overallReadinessScore,
        stats,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </DocOpsContext.Provider>
  );
};

export const useDocOps = () => {
  const context = useContext(DocOpsContext);
  if (!context) {
    throw new Error('useDocOps must be used within a DocOpsProvider');
  }
  return context;
};
