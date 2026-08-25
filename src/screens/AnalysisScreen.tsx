import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  GitPullRequest,
  ListChecks,
  Calendar,
  Sparkles,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Search,
  Plus,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { RequirementItem, RiskItem } from '../types';

export const AnalysisScreen: React.FC = () => {
  const {
    documents,
    selectedDocumentId,
    setSelectedDocumentId,
    requirements,
    risks,
    conflicts,
    openCitationModal,
    setCurrentScreen,
    setIsNewActionModalOpen,
  } = useDocOps();

  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'deadlines' | 'eligibility' | 'risks'>('overview');

  const activeDoc = documents.find((d) => d.id === selectedDocumentId) || documents[0];
  const docReqs = requirements.filter((r) => r.documentId === activeDoc?.id);
  const docRisks = risks.filter((r) => r.documentId === activeDoc?.id);
  const docConflicts = conflicts.filter((c) => c.docA.includes(activeDoc?.name) || c.docB.includes(activeDoc?.name));

  // Deadlines data derived from documents
  const DEADLINES = [
    { title: 'Pre-Bid Clarification Window Closes', date: '2026-08-28 (17:00 IST)', type: 'Clarification', page: 6, status: 'Urgent', desc: 'Last date for submitting formal queries regarding Liquidated Damages cap.' },
    { title: 'Electronic Bid Submission Deadline', date: '2026-09-15 (15:00 UTC / 17:00 IST)', type: 'Cutoff', page: 4, status: 'Critical', desc: 'Conflict detected between cover page and Section 3.2. Early submission advised.' },
    { title: 'Earnest Money Deposit / Bank Guarantee Due', date: '2026-09-15 (Prior to Submission)', type: 'Financial', page: 28, status: 'Mandatory', desc: '5% Performance Security bond draft required.' },
    { title: 'Technical Bid Opening & Key Personnel Audit', date: '2026-09-20', type: 'Audit', page: 34, status: 'Scheduled', desc: 'Verification of 5 Solutions Architects with 7+ years history.' },
  ];

  // Eligibility Checklist
  const ELIGIBILITY = [
    { criterion: 'Valid ISO/IEC 27001:2022 Certification', status: 'Passed', page: 14, evidence: 'ISO_27001_Global_Certificate_2026.pdf', notes: 'Verified and active until Nov 2027.' },
    { criterion: 'Minimum Annual Turnover > $20M for 3 Financial Years', status: 'Passed', page: 22, evidence: 'Audited Financial Statements (FY 2024-2026)', notes: 'CA certified financial audits verified.' },
    { criterion: '24/7 Security Operations Center Tier-3 Compliance', status: 'Passed', page: 42, evidence: 'SOC_Operational_Audit_Report_Q2.pdf', notes: 'Tier-3 compliant facility verified.' },
    { criterion: '5 Certified Solutions Architects (7+ Years Verifiable Experience)', status: 'Review Needed', page: 51, evidence: 'Team_Resumes_Bundle.pdf', notes: 'Candidate 5 has 6.2 years vs required 7.0 years.' },
    { criterion: 'Irrevocable 5% Bank Guarantee Bond from Scheduled Bank', status: 'Missing Proof', page: 28, evidence: 'None', notes: 'Pending Treasury issuance.' },
  ];

  if (!activeDoc) {
    return (
      <div className="p-8 text-center text-slate-400">
        <p>No document selected. Please select a document from the vault.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Top Bar: Switcher and Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <select
                value={selectedDocumentId}
                onChange={(e) => setSelectedDocumentId(e.target.value)}
                className="text-base font-bold text-slate-900 bg-transparent border-b border-dashed border-slate-400 hover:border-slate-800 focus:outline-hidden cursor-pointer"
              >
                {documents.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center space-x-2">
              <span>{activeDoc.category}</span>
              <span>•</span>
              <span>{activeDoc.pagesCount} Pages</span>
              <span>•</span>
              <span>Ingested: {activeDoc.uploadedAt}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setIsNewActionModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Action</span>
          </button>
          <button
            onClick={() => setCurrentScreen('ask')}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Query with AI</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row for Active Document */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Readiness Score
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{activeDoc.readinessScore}%</span>
            <ShieldCheck className="w-5 h-5 text-brand-600" />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Based on verified evidence coverage</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Requirements
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{docReqs.length || activeDoc.requirementsCount}</span>
            <ListChecks className="w-5 h-5 text-slate-600" />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">
            {docReqs.filter((r) => r.status === 'Satisfied').length} Verified • {docReqs.filter((r) => r.status === 'Evidence Missing').length} Gaps
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Identified Risks
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{docRisks.length || activeDoc.risksCount}</span>
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <p className="text-[10px] text-rose-600 mt-1">
            {docRisks.filter((r) => r.severity === 'Critical').length} Critical financial penalties
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Detected Conflicts
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{docConflicts.length || activeDoc.conflictsCount}</span>
            <GitPullRequest className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-[10px] text-amber-600 mt-1">Timezone & warranty clause discrepancies</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-slate-200">
        <div className="flex space-x-6 text-xs font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-brand-600 text-brand-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Overview & AI Summary
          </button>
          <button
            onClick={() => setActiveTab('requirements')}
            className={`py-3 border-b-2 transition-all ${
              activeTab === 'requirements'
                ? 'border-brand-600 text-brand-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Extracted Requirements ({docReqs.length})
          </button>
          <button
            onClick={() => setActiveTab('deadlines')}
            className={`py-3 border-b-2 transition-all ${
              activeTab === 'deadlines'
                ? 'border-brand-600 text-brand-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Dates & Deadlines Timeline
          </button>
          <button
            onClick={() => setActiveTab('eligibility')}
            className={`py-3 border-b-2 transition-all ${
              activeTab === 'eligibility'
                ? 'border-brand-600 text-brand-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Eligibility Matrix ({ELIGIBILITY.length})
          </button>
          <button
            onClick={() => setActiveTab('risks')}
            className={`py-3 border-b-2 transition-all ${
              activeTab === 'risks'
                ? 'border-brand-600 text-brand-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Risk Breakdown ({docRisks.length})
          </button>
        </div>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* AI Executive Summary Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-brand-600" />
                <span>Executive Document Intelligence Summary</span>
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                Deterministic OCR Grounded
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              {activeDoc.summary}
            </p>
            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                  Procuring Authority / Issuer
                </span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{activeDoc.author}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                  Document Type & Scope
                </span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{activeDoc.category} ({activeDoc.pagesCount} pages)</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                  Key Verification Status
                </span>
                <span className="font-semibold text-emerald-700 mt-0.5 block">Audit Ready with 2 Action Gaps</span>
              </div>
            </div>
          </div>

          {/* Key Findings List */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Key AI Findings & Clause Citations</h3>
            <div className="space-y-3 text-xs">
              {docReqs.map((req) => (
                <div
                  key={req.id}
                  className="p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-[10px] px-1.5 py-0.5 bg-slate-200 rounded text-slate-800">
                        {req.code}
                      </span>
                      <span className="font-bold text-slate-900">{req.title}</span>
                      <span
                        className={`text-[10px] px-2 py-0.2 rounded-full font-medium ${
                          req.status === 'Satisfied'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-1 italic">
                      &ldquo;{req.sourceExcerpt}&rdquo;
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      openCitationModal({
                        docName: req.docTitle,
                        page: req.sourcePage,
                        excerpt: req.sourceExcerpt,
                        confidence: req.confidenceScore,
                        category: req.category,
                        notes: req.gapDescription,
                      })
                    }
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-white border border-slate-200 hover:border-brand-300 text-slate-700 hover:text-brand-700 rounded-md text-[11px] font-medium transition-colors shrink-0 shadow-2xs"
                  >
                    <span>Page {req.sourcePage} Excerpt</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Requirements Table */}
      {activeTab === 'requirements' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Extracted Requirements & Evidence Mapping</h3>
            <button
              onClick={() => setCurrentScreen('requirements')}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              Open Full Compliance Matrix →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Requirement</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Confidence</th>
                  <th className="py-3 px-4">Evidence Attached</th>
                  <th className="py-3 px-4 text-right">Citation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {docReqs.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">{req.code}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">{req.title}</td>
                    <td className="py-3 px-4 text-slate-600">{req.category}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          req.status === 'Satisfied'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700">{req.confidenceScore}%</td>
                    <td className="py-3 px-4 text-slate-600 truncate max-w-[180px]">
                      {req.evidenceAttached || <span className="text-amber-600 font-medium">Missing</span>}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() =>
                          openCitationModal({
                            docName: req.docTitle,
                            page: req.sourcePage,
                            excerpt: req.sourceExcerpt,
                            confidence: req.confidenceScore,
                            category: req.category,
                            notes: req.gapDescription,
                          })
                        }
                        className="text-brand-600 hover:underline font-medium"
                      >
                        Page {req.sourcePage}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Deadlines */}
      {activeTab === 'deadlines' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Extracted Critical Deadlines & Cutoffs</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Chronological milestones parsed from tender clauses</p>
          </div>

          <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
            {DEADLINES.map((dl, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] top-0 w-3.5 h-3.5 rounded-full bg-white border-2 border-brand-600"></div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{dl.title}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        dl.status === 'Critical'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {dl.status}
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold text-brand-700 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{dl.date}</span>
                  </div>
                  <p className="text-[11px] text-slate-600">{dl.desc}</p>
                  <div className="text-[10px] text-slate-400 pt-1">
                    Extracted from Page {dl.page}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Eligibility Matrix */}
      {activeTab === 'eligibility' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200">
            <h3 className="text-sm font-bold text-slate-900">Bidder Qualification & Eligibility Matrix</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Automated cross-check of mandatory requirements vs uploaded credentials</p>
          </div>
          <div className="divide-y divide-slate-100">
            {ELIGIBILITY.map((item, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    {item.status === 'Passed' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                    <span className="font-semibold text-slate-900">{item.criterion}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-6">{item.notes}</p>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                      item.status === 'Passed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {item.status}
                  </span>
                  <button
                    onClick={() =>
                      openCitationModal({
                        docName: activeDoc.name,
                        page: item.page,
                        excerpt: item.criterion,
                        notes: item.notes,
                      })
                    }
                    className="text-slate-400 hover:text-brand-600"
                    title="View Clause"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Risks Breakdown */}
      {activeTab === 'risks' && (
        <div className="space-y-4">
          {docRisks.map((risk) => (
            <div
              key={risk.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      risk.severity === 'Critical'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {risk.severity} Severity
                  </span>
                  <h4 className="text-xs font-bold text-slate-900">{risk.title}</h4>
                </div>
                <span className="text-[10px] font-mono text-slate-400">Page {risk.sourcePage}</span>
              </div>

              <div className="p-3 bg-amber-50/40 border-l-4 border-amber-400 rounded-r-lg font-mono text-[11px] text-slate-800">
                &ldquo;{risk.sourceExcerpt}&rdquo;
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="font-semibold text-slate-700 block mb-1">AI Risk Assessment</span>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{risk.aiAssessment}</p>
                </div>
                <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                  <span className="font-semibold text-blue-900 block mb-1">Recommended Action</span>
                  <p className="text-[11px] text-blue-800 leading-relaxed">{risk.recommendedAction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
