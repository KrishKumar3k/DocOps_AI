import React, { useState } from 'react';
import {
  ListChecks,
  Search,
  Filter,
  ShieldCheck,
  AlertTriangle,
  FileText,
  ExternalLink,
  Plus,
  Paperclip,
  CheckCircle2,
  X,
  Sparkles,
  ArrowRight,
  Download,
  AlertCircle,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { RequirementItem, RequirementStatus } from '../types';

export const RequirementsScreen: React.FC = () => {
  const {
    requirements,
    evidenceList,
    updateRequirementStatus,
    attachEvidenceToRequirement,
    openCitationModal,
    setIsNewActionModalOpen,
    setIsExportModalOpen,
    showToast,
  } = useDocOps();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [confidenceFilter, setConfidenceFilter] = useState<string>('All');
  const [selectedReq, setSelectedReq] = useState<RequirementItem | null>(null);
  const [selectedEvidenceToAttach, setSelectedEvidenceToAttach] = useState<string>('');

  const categories = ['All', 'Security', 'Financial', 'Operational', 'Legal', 'Compliance'];
  const statuses = ['All', 'Satisfied', 'Evidence Missing', 'Needs Review'];
  const confidences = ['All', 'Verified', 'Inferred', 'Uncertain'];

  const filteredReqs = requirements.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.code.toLowerCase().includes(search.toLowerCase()) ||
      r.docTitle.toLowerCase().includes(search.toLowerCase()) ||
      r.sourceExcerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || r.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchesConf = confidenceFilter === 'All' || r.confidence === confidenceFilter;
    return matchesSearch && matchesCat && matchesStatus && matchesConf;
  });

  const handleAttachEvidence = () => {
    if (!selectedReq || !selectedEvidenceToAttach) return;
    attachEvidenceToRequirement(selectedReq.id, selectedEvidenceToAttach);
    setSelectedReq((prev) =>
      prev
        ? {
            ...prev,
            status: 'Satisfied',
            evidenceAttached: selectedEvidenceToAttach,
            evidenceMatchScore: 98,
          }
        : null
    );
    setSelectedEvidenceToAttach('');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Requirements & Compliance Matrix
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Grounded requirement extraction cross-referenced against your credentials vault.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsNewActionModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search requirements, clause codes (e.g. SEC-04), or text..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-brand-500 focus:bg-white"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50 text-xs">
              <span className="text-[11px] font-semibold text-slate-400 px-1.5">Category:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    categoryFilter === cat
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50 text-xs">
              <span className="text-[11px] font-semibold text-slate-400 px-1.5">Status:</span>
              {statuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Layout */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold text-[10px]">
              <tr>
                <th className="py-3.5 px-4 w-24">Code</th>
                <th className="py-3.5 px-4 min-w-[260px]">Requirement Details</th>
                <th className="py-3.5 px-4">Origin Document</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Confidence</th>
                <th className="py-3.5 px-4">Evidence Status</th>
                <th className="py-3.5 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReqs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    <ListChecks className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold text-slate-600 text-xs">No requirements matched your filters</p>
                    <p className="text-[11px] mt-0.5">Try resetting search filters.</p>
                  </td>
                </tr>
              ) : (
                filteredReqs.map((req) => (
                  <tr
                    key={req.id}
                    onClick={() => setSelectedReq(req)}
                    className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                      selectedReq?.id === req.id ? 'bg-brand-50/40' : ''
                    }`}
                  >
                    {/* Code */}
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      <span className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200">
                        {req.code}
                      </span>
                    </td>

                    {/* Title & Excerpt */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 group-hover:text-brand-600">
                        {req.title}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 italic">
                        &ldquo;{req.sourceExcerpt}&rdquo;
                      </p>
                    </td>

                    {/* Doc Title */}
                    <td className="py-3 px-4 text-slate-600 truncate max-w-[160px]">
                      {req.docTitle}
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-medium border border-slate-200/60">
                        {req.category}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center space-x-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                          req.status === 'Satisfied'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            req.status === 'Satisfied' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        ></span>
                        <span>{req.status}</span>
                      </span>
                    </td>

                    {/* Confidence */}
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          req.confidence === 'Verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.confidence === 'Inferred'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {req.confidenceScore}% {req.confidence}
                      </span>
                    </td>

                    {/* Evidence Attached */}
                    <td className="py-3 px-4">
                      {req.evidenceAttached ? (
                        <span className="flex items-center text-[11px] text-emerald-700 font-medium truncate max-w-[140px]">
                          <Paperclip className="w-3 h-3 mr-1 shrink-0" />
                          <span className="truncate">{req.evidenceAttached}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] text-amber-600 font-medium flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1 shrink-0" />
                          <span>Missing Proof</span>
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openCitationModal({
                            docName: req.docTitle,
                            page: req.sourcePage,
                            excerpt: req.sourceExcerpt,
                            confidence: req.confidenceScore,
                            category: req.category,
                            notes: req.gapDescription,
                          });
                        }}
                        className="text-brand-600 hover:text-brand-800 font-medium text-[11px]"
                      >
                        Page {req.sourcePage}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Requirement Detail Side Drawer */}
      {selectedReq && (
        <div className="fixed inset-y-0 right-0 z-40 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center space-x-2">
              <span className="font-mono font-bold text-xs px-2 py-0.5 bg-slate-200 rounded text-slate-800">
                {selectedReq.code}
              </span>
              <h3 className="text-sm font-bold text-slate-900 truncate">Requirement Details</h3>
            </div>
            <button
              onClick={() => setSelectedReq(null)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Requirement Title
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">{selectedReq.title}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{selectedReq.docTitle}</p>
            </div>

            {/* Status Selector */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
              <span className="text-[11px] font-semibold text-slate-700 block">Verification Status</span>
              <div className="flex space-x-2">
                {(['Satisfied', 'Evidence Missing', 'Needs Review'] as RequirementStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateRequirementStatus(selectedReq.id, st);
                      setSelectedReq({ ...selectedReq, status: st });
                    }}
                    className={`flex-1 py-1.5 px-2 rounded text-[10px] font-bold transition-all ${
                      selectedReq.status === st
                        ? st === 'Satisfied'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-500 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Document Citation Excerpt */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                  Source Clause (Page {selectedReq.sourcePage})
                </span>
                <button
                  onClick={() =>
                    openCitationModal({
                      docName: selectedReq.docTitle,
                      page: selectedReq.sourcePage,
                      excerpt: selectedReq.sourceExcerpt,
                      confidence: selectedReq.confidenceScore,
                      category: selectedReq.category,
                      notes: selectedReq.gapDescription,
                    })
                  }
                  className="text-brand-600 hover:underline text-[11px] font-medium"
                >
                  Full Citation
                </button>
              </div>
              <div className="p-3 bg-amber-50/50 border-l-4 border-amber-400 rounded-r-lg font-mono text-[11px] text-slate-800 leading-relaxed">
                &ldquo;{selectedReq.sourceExcerpt}&rdquo;
              </div>
            </div>

            {/* Gap Analysis */}
            {selectedReq.gapDescription && (
              <div className="p-3 bg-rose-50/50 rounded-lg border border-rose-100 space-y-1">
                <span className="font-semibold text-rose-900 block text-xs">Identified Gap</span>
                <p className="text-[11px] text-rose-800 leading-relaxed">{selectedReq.gapDescription}</p>
              </div>
            )}

            {/* Non-compliance penalty */}
            {selectedReq.penaltyRisk && (
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                <span className="font-semibold text-slate-700 block text-xs">Penalty / Disqualification Risk</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">{selectedReq.penaltyRisk}</p>
              </div>
            )}

            {/* Evidence Linker */}
            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2.5">
              <span className="font-semibold text-slate-800 block text-xs">Evidence Attachment</span>
              {selectedReq.evidenceAttached ? (
                <div className="p-2.5 bg-white rounded border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium text-slate-800 text-[11px]">
                      {selectedReq.evidenceAttached}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                    100% Match
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-500">
                    No verified certificate attached. Select from evidence repository:
                  </p>
                  <div className="flex space-x-2">
                    <select
                      value={selectedEvidenceToAttach}
                      onChange={(e) => setSelectedEvidenceToAttach(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden"
                    >
                      <option value="">Select Certificate / Document...</option>
                      {evidenceList.map((evi) => (
                        <option key={evi.id} value={evi.title}>
                          {evi.title}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleAttachEvidence}
                      disabled={!selectedEvidenceToAttach}
                      className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium disabled:opacity-40"
                    >
                      Link
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Drawer Footer CTA */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex space-x-2">
            <button
              onClick={() => {
                setIsNewActionModalOpen(true);
                setSelectedReq(null);
              }}
              className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center space-x-1.5 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Mitigation Action</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
