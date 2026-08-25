import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  FileText,
  ListChecks,
  AlertTriangle,
  CheckSquare,
  FolderCheck,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ScreenType } from '../types';

export const GlobalSearchModal: React.FC = () => {
  const {
    isGlobalSearchOpen,
    setIsGlobalSearchOpen,
    documents,
    requirements,
    risks,
    actions,
    evidenceList,
    setCurrentScreen,
    setSelectedDocumentId,
    openCitationModal,
  } = useDocOps();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen(!isGlobalSearchOpen);
      }
      if (e.key === 'Escape' && isGlobalSearchOpen) {
        setIsGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGlobalSearchOpen, setIsGlobalSearchOpen]);

  useEffect(() => {
    if (isGlobalSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isGlobalSearchOpen]);

  if (!isGlobalSearchOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedDocs = q
    ? documents.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      )
    : documents.slice(0, 3);

  const matchedReqs = q
    ? requirements.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.code.toLowerCase().includes(q) ||
          r.sourceExcerpt.toLowerCase().includes(q)
      )
    : requirements.slice(0, 3);

  const matchedRisks = q
    ? risks.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.aiAssessment.toLowerCase().includes(q)
      )
    : risks.slice(0, 2);

  const matchedActions = q
    ? actions.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.assignee.name.toLowerCase().includes(q)
      )
    : actions.slice(0, 2);

  const hasResults =
    matchedDocs.length > 0 ||
    matchedReqs.length > 0 ||
    matchedRisks.length > 0 ||
    matchedActions.length > 0;

  const handleSelectDoc = (docId: string) => {
    setSelectedDocumentId(docId);
    setCurrentScreen('analysis');
    setIsGlobalSearchOpen(false);
  };

  const handleSelectReq = (req: typeof requirements[0]) => {
    openCitationModal({
      docName: req.docTitle,
      page: req.sourcePage,
      excerpt: req.sourceExcerpt,
      confidence: req.confidenceScore,
      category: req.category,
      notes: req.gapDescription,
    });
    setIsGlobalSearchOpen(false);
  };

  const handleSelectRisk = () => {
    setCurrentScreen('risks');
    setIsGlobalSearchOpen(false);
  };

  const handleSelectAction = () => {
    setCurrentScreen('actions');
    setIsGlobalSearchOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all documents, requirements, risks, actions, and evidence..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsGlobalSearchOpen(false)}
            className="ml-2 text-xs font-medium text-slate-400 hover:text-slate-700 px-2 py-1 rounded bg-slate-200/60"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-3 space-y-4 text-xs divide-y divide-slate-100">
          {!hasResults && (
            <div className="py-12 text-center text-slate-400">
              <p className="text-sm font-medium text-slate-600">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1">Try searching by clause keyword, requirement code (e.g. SEC-04), or document name.</p>
            </div>
          )}

          {/* Documents Section */}
          {matchedDocs.length > 0 && (
            <div className="pt-2 first:pt-0">
              <div className="px-2 mb-1.5 font-semibold text-[11px] uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Documents ({matchedDocs.length})</span>
                <span className="text-[10px] text-slate-400 lowercase">Press to analyze</span>
              </div>
              <div className="space-y-1">
                {matchedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => handleSelectDoc(doc.id)}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100/80 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-7 h-7 rounded bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="font-semibold text-slate-800 group-hover:text-brand-600 transition-colors truncate">
                          {doc.name}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center space-x-2">
                          <span>{doc.category}</span>
                          <span>•</span>
                          <span>{doc.pagesCount} pages</span>
                          <span>•</span>
                          <span className="font-medium text-emerald-600">{doc.readinessScore}% Readiness</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Requirements Section */}
          {matchedReqs.length > 0 && (
            <div className="pt-3">
              <div className="px-2 mb-1.5 font-semibold text-[11px] uppercase tracking-wider text-slate-400">
                Requirements & Clauses ({matchedReqs.length})
              </div>
              <div className="space-y-1">
                {matchedReqs.map((req) => (
                  <div
                    key={req.id}
                    onClick={() => handleSelectReq(req)}
                    className="flex items-start justify-between p-2.5 rounded-lg hover:bg-slate-100/80 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-start space-x-3 min-w-0">
                      <div className="w-7 h-7 rounded bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100 mt-0.5">
                        <ListChecks className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-bold text-[10px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-700">
                            {req.code}
                          </span>
                          <span className="font-semibold text-slate-800 group-hover:text-brand-600 transition-colors">
                            {req.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          &ldquo;{req.sourceExcerpt}&rdquo;
                        </p>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {req.docTitle} • Page {req.sourcePage}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-brand-600 group-hover:underline shrink-0 ml-2">
                      View Citation
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risks Section */}
          {matchedRisks.length > 0 && (
            <div className="pt-3">
              <div className="px-2 mb-1.5 font-semibold text-[11px] uppercase tracking-wider text-slate-400">
                Risks & Conflicts ({matchedRisks.length})
              </div>
              <div className="space-y-1">
                {matchedRisks.map((risk) => (
                  <div
                    key={risk.id}
                    onClick={handleSelectRisk}
                    className="flex items-start justify-between p-2.5 rounded-lg hover:bg-slate-100/80 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-start space-x-3 min-w-0">
                      <div className="w-7 h-7 rounded bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100 mt-0.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">
                            {risk.severity}
                          </span>
                          <span className="font-semibold text-slate-800 group-hover:text-rose-600 transition-colors">
                            {risk.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {risk.aiAssessment}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions Section */}
          {matchedActions.length > 0 && (
            <div className="pt-3">
              <div className="px-2 mb-1.5 font-semibold text-[11px] uppercase tracking-wider text-slate-400">
                Action Items ({matchedActions.length})
              </div>
              <div className="space-y-1">
                {matchedActions.map((act) => (
                  <div
                    key={act.id}
                    onClick={handleSelectAction}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-100/80 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-7 h-7 rounded bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                        <CheckSquare className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="font-semibold text-slate-800 group-hover:text-brand-600 transition-colors truncate">
                          {act.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Assigned to {act.assignee.name} • Due {act.dueDate}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-700">
                      {act.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Search spans entire multi-document intelligence graph</span>
          <span className="flex items-center space-x-2">
            <span>Navigation: ↑ ↓</span>
            <span>Select: ↵</span>
          </span>
        </div>
      </div>
    </div>
  );
};
