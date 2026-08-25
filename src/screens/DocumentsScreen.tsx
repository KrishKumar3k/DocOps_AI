import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Plus,
  UploadCloud,
  MoreHorizontal,
  RefreshCw,
  Trash2,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  GitPullRequest,
  CheckCircle2,
  FileSpreadsheet,
  Download,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { DocumentItem } from '../types';

export const DocumentsScreen: React.FC = () => {
  const {
    documents,
    deleteDocument,
    reanalyzeDocument,
    setSelectedDocumentId,
    setCurrentScreen,
    setIsUploadModalOpen,
  } = useDocOps();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [sortField, setSortField] = useState<'name' | 'readinessScore' | 'uploadedAt'>('uploadedAt');

  const categories = ['All', 'Tender', 'Contract', 'Policy', 'Grant'];
  const statuses = ['All', 'Analyzed', 'Needs Review', 'Processing'];

  const filteredDocs = documents
    .filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
        doc.author.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || doc.status === selectedStatus;
      return matchesSearch && matchesCat && matchesStatus;
    })
    .sort((a, b) => {
      if (sortField === 'readinessScore') return b.readinessScore - a.readinessScore;
      if (sortField === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedDocIds(filteredDocs.map((d) => d.id));
    } else {
      setSelectedDocIds([]);
    }
  };

  const toggleSelectDoc = (id: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleOpenDoc = (id: string) => {
    setSelectedDocumentId(id);
    setCurrentScreen('analysis');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Document Intelligence Vault
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Central repository for tenders, contracts, SOPs, and compliance frameworks.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, tag, or author..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-brand-500 focus:bg-white"
            />
          </div>

          {/* Category & Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50 text-xs">
              <span className="text-[11px] font-semibold text-slate-400 px-1.5">Type:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    selectedCategory === cat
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
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    selectedStatus === st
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

        {/* Batch action banner if items selected */}
        {selectedDocIds.length > 0 && (
          <div className="p-2.5 bg-brand-50 border border-brand-100 rounded-lg flex items-center justify-between text-xs text-brand-900 animate-in fade-in">
            <span className="font-semibold">{selectedDocIds.length} documents selected</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  selectedDocIds.forEach((id) => reanalyzeDocument(id));
                  setSelectedDocIds([]);
                }}
                className="px-2.5 py-1 bg-white border border-brand-200 rounded text-brand-700 hover:bg-brand-50 font-medium"
              >
                Batch Re-Analyze
              </button>
              <button
                onClick={() => {
                  selectedDocIds.forEach((id) => deleteDocument(id));
                  setSelectedDocIds([]);
                }}
                className="px-2.5 py-1 bg-rose-50 border border-rose-200 rounded text-rose-700 hover:bg-rose-100 font-medium"
              >
                Delete Selected
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold text-[10px]">
              <tr>
                <th className="p-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={
                      filteredDocs.length > 0 &&
                      selectedDocIds.length === filteredDocs.length
                    }
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </th>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Pages</th>
                <th className="py-3 px-4 text-center">Requirements</th>
                <th className="py-3 px-4 text-center">Risks / Conflicts</th>
                <th className="py-3 px-4 text-center">Readiness</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold text-slate-600 text-xs">No documents matched your criteria</p>
                    <p className="text-[11px] mt-0.5">Try clearing filters or uploading a new file.</p>
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc) => {
                  const isSelected = selectedDocIds.includes(doc.id);
                  return (
                    <tr
                      key={doc.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-brand-50/30' : ''
                      }`}
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectDoc(doc.id)}
                          className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                        />
                      </td>

                      {/* Title & Metadata */}
                      <td className="py-3.5 px-4 min-w-[240px]">
                        <div
                          onClick={() => handleOpenDoc(doc.id)}
                          className="font-semibold text-slate-900 hover:text-brand-600 cursor-pointer flex items-center space-x-2"
                        >
                          <span className="truncate">{doc.name}</span>
                          <span className="text-[9px] px-1 py-0.2 font-mono bg-slate-100 text-slate-600 rounded border border-slate-200">
                            {doc.type}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center space-x-2">
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span>{doc.uploadedAt}</span>
                          <span>•</span>
                          <span>{doc.author.split(' ')[0]}</span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-[11px] border border-slate-200/60">
                          {doc.category}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center space-x-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
                            doc.status === 'Analyzed'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : doc.status === 'Processing'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 animate-pulse'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              doc.status === 'Analyzed'
                                ? 'bg-emerald-500'
                                : doc.status === 'Processing'
                                ? 'bg-blue-500'
                                : 'bg-amber-500'
                            }`}
                          ></span>
                          <span>{doc.status}</span>
                        </span>
                      </td>

                      {/* Pages */}
                      <td className="py-3.5 px-4 text-center font-mono text-slate-600">
                        {doc.pagesCount}
                      </td>

                      {/* Requirements */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-semibold text-slate-800">
                          {doc.requirementsCount}
                        </span>
                      </td>

                      {/* Risks & Conflicts */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          {doc.risksCount > 0 && (
                            <span className="inline-flex items-center text-[10px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                              <AlertTriangle className="w-3 h-3 mr-0.5" />
                              {doc.risksCount}
                            </span>
                          )}
                          {doc.conflictsCount > 0 && (
                            <span className="inline-flex items-center text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                              <GitPullRequest className="w-3 h-3 mr-0.5" />
                              {doc.conflictsCount}
                            </span>
                          )}
                          {doc.risksCount === 0 && doc.conflictsCount === 0 && (
                            <span className="text-slate-400">—</span>
                          )}
                        </div>
                      </td>

                      {/* Readiness Score */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-12 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                            <div
                              className={`h-1.5 rounded-full ${
                                doc.readinessScore >= 80
                                  ? 'bg-emerald-600'
                                  : doc.readinessScore >= 60
                                  ? 'bg-brand-600'
                                  : 'bg-amber-500'
                              }`}
                              style={{ width: `${doc.readinessScore}%` }}
                            ></div>
                          </div>
                          <span className="font-bold text-slate-900 text-xs">
                            {doc.readinessScore}%
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => handleOpenDoc(doc.id)}
                            className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded transition-colors"
                            title="Deep Document Analysis"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reanalyzeDocument(doc.id)}
                            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors"
                            title="Re-run AI Extraction"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteDocument(doc.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                            title="Delete Document"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredDocs.length} of {documents.length} indexed documents</span>
          <span className="text-[11px] text-slate-400">All data encrypted with AES-256 at rest</span>
        </div>
      </div>
    </div>
  );
};
