import React, { useState } from 'react';
import {
  AlertTriangle,
  GitPullRequest,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Plus,
  Mail,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ConflictItem, RiskItem } from '../types';

export const RisksScreen: React.FC = () => {
  const {
    risks,
    conflicts,
    updateRiskStatus,
    resolveConflict,
    openCitationModal,
    setIsNewActionModalOpen,
    showToast,
  } = useDocOps();

  const [activeView, setActiveView] = useState<'conflicts' | 'risks'>('conflicts');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerateClarificationLetter = (conflict: ConflictItem) => {
    const text = `PRE-BID CLARIFICATION REQUEST\nTo: Tender Evaluation Committee\nRegarding: Discrepancy in ${conflict.title}\n\nClause Reference A: (Page ${conflict.sourceAPage}) ${conflict.sourceAExcerpt}\nClause Reference B: (Page ${conflict.sourceBPage}) ${conflict.sourceBExcerpt}\n\nAssessment & Query: We respectfully request written clarification as to which timeline / clause takes precedence.`;
    navigator.clipboard.writeText(text);
    setCopiedId(conflict.id);
    showToast('Clarification query draft copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Risks & Conflict Detection Engine
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Automated clause discrepancy mapping, timeline collisions, and liability exposure audits.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-medium">
            <button
              onClick={() => setActiveView('conflicts')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeView === 'conflicts'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Clause Conflicts ({conflicts.length})
            </button>
            <button
              onClick={() => setActiveView('risks')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeView === 'risks'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Identified Risks ({risks.length})
            </button>
          </div>

          <button
            onClick={() => setIsNewActionModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Mitigation</span>
          </button>
        </div>
      </div>

      {/* View 1: Clause Conflicts (Side-by-Side Comparator) */}
      {activeView === 'conflicts' && (
        <div className="space-y-6">
          {conflicts.map((conf) => (
            <div
              key={conf.id}
              className={`bg-white rounded-xl border p-6 shadow-2xs space-y-5 transition-all ${
                conf.status === 'Resolved'
                  ? 'border-slate-200 opacity-75 bg-slate-50/50'
                  : 'border-slate-300'
              }`}
            >
              {/* Conflict Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                    <GitPullRequest className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          conf.severity === 'Critical'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {conf.severity} Severity
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">{conf.title}</h3>
                    </div>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    conf.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {conf.status}
                </span>
              </div>

              {/* Side-by-Side Clause Diff Comparator */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Source A */}
                <div className="p-4 rounded-lg bg-rose-50/40 border border-rose-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-rose-900 text-xs">Source Clause A</span>
                    <span
                      onClick={() =>
                        openCitationModal({
                          docName: conf.docA,
                          page: conf.sourceAPage,
                          excerpt: conf.sourceAExcerpt,
                          notes: 'Clause A in conflict comparator',
                        })
                      }
                      className="text-[11px] font-medium text-brand-600 hover:underline cursor-pointer"
                    >
                      Page {conf.sourceAPage} (Citation)
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">{conf.docA}</div>
                  <div className="p-3 bg-white rounded border border-rose-200 font-mono text-[11px] text-slate-800 leading-relaxed shadow-2xs">
                    {conf.sourceAExcerpt}
                  </div>
                </div>

                {/* Source B */}
                <div className="p-4 rounded-lg bg-amber-50/40 border border-amber-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-amber-900 text-xs">Source Clause B</span>
                    <span
                      onClick={() =>
                        openCitationModal({
                          docName: conf.docB,
                          page: conf.sourceBPage,
                          excerpt: conf.sourceBExcerpt,
                          notes: 'Clause B in conflict comparator',
                        })
                      }
                      className="text-[11px] font-medium text-brand-600 hover:underline cursor-pointer"
                    >
                      Page {conf.sourceBPage} (Citation)
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">{conf.docB}</div>
                  <div className="p-3 bg-white rounded border border-amber-200 font-mono text-[11px] text-slate-800 leading-relaxed shadow-2xs">
                    {conf.sourceBExcerpt}
                  </div>
                </div>
              </div>

              {/* AI Assessment & Recommendation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200/80 space-y-1">
                  <span className="font-semibold text-slate-800 block">AI Impact Assessment</span>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{conf.aiAssessment}</p>
                </div>

                <div className="p-3.5 bg-blue-50/50 rounded-lg border border-blue-100 space-y-1">
                  <span className="font-semibold text-blue-900 block">Recommended Resolution</span>
                  <p className="text-[11px] text-blue-800 leading-relaxed">{conf.recommendedAction}</p>
                </div>
              </div>

              {/* Resolution Actions */}
              {conf.status !== 'Resolved' && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                  <button
                    onClick={() => handleGenerateClarificationLetter(conf)}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors shadow-2xs"
                  >
                    {copiedId === conf.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                    )}
                    <span>{copiedId === conf.id ? 'Draft Copied' : 'Draft Pre-Bid Query Email'}</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => resolveConflict(conf.id, 'Resolved by adopting conservative clause constraint.')}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark as Resolved</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* View 2: Identified Risks */}
      {activeView === 'risks' && (
        <div className="space-y-4">
          {risks.map((risk) => (
            <div
              key={risk.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      risk.severity === 'Critical'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {risk.severity} Severity
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{risk.title}</h3>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[11px] text-slate-500">{risk.docTitle}</span>
                  <span className="text-slate-300">•</span>
                  <button
                    onClick={() =>
                      openCitationModal({
                        docName: risk.docTitle,
                        page: risk.sourcePage,
                        excerpt: risk.sourceExcerpt,
                        notes: risk.aiAssessment,
                      })
                    }
                    className="text-brand-600 hover:underline font-medium"
                  >
                    Page {risk.sourcePage}
                  </button>
                </div>
              </div>

              <div className="p-3 bg-amber-50/40 border-l-4 border-amber-400 rounded-r-lg font-mono text-[11px] text-slate-800 leading-relaxed">
                &ldquo;{risk.sourceExcerpt}&rdquo;
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="font-semibold text-slate-800 block mb-1">AI Exposure Assessment</span>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{risk.aiAssessment}</p>
                </div>
                <div className="p-3.5 bg-blue-50/50 rounded-lg border border-blue-100">
                  <span className="font-semibold text-blue-900 block mb-1">Recommended Mitigation</span>
                  <p className="text-[11px] text-blue-800 leading-relaxed">{risk.recommendedAction}</p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-semibold text-slate-500">Status:</span>
                  <select
                    value={risk.status}
                    onChange={(e) => updateRiskStatus(risk.id, e.target.value as any)}
                    className="px-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 font-semibold focus:outline-hidden"
                  >
                    <option value="Open">Open</option>
                    <option value="Mitigated">Mitigated</option>
                    <option value="Accepted">Accepted</option>
                  </select>
                </div>

                <button
                  onClick={() => setIsNewActionModalOpen(true)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors shadow-2xs"
                >
                  Create Mitigation Action
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
