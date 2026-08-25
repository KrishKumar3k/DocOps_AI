import React, { useState } from 'react';
import {
  FolderCheck,
  Search,
  Plus,
  UploadCloud,
  FileText,
  ShieldCheck,
  Calendar,
  ExternalLink,
  Trash2,
  Paperclip,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { EvidenceItem } from '../types';

export const EvidenceScreen: React.FC = () => {
  const { evidenceList, uploadEvidenceItem, deleteEvidenceItem, showToast } = useDocOps();

  const [search, setSearch] = useState('');
  const [showUploadDrawer, setShowUploadDrawer] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newExpiry, setNewExpiry] = useState('');
  const [newReqCode, setNewReqCode] = useState('FIN-02');

  const filteredEvidence = evidenceList.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.issuer.toLowerCase().includes(search.toLowerCase()) ||
      e.linkedRequirementCodes.some((c) => c.toLowerCase().includes(search.toLowerCase()))
  );

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    uploadEvidenceItem({
      title: newTitle.trim(),
      fileType: 'PDF',
      size: '2.4 MB',
      verifiedStatus: 'Verified',
      issuer: newIssuer.trim() || 'Internal Legal / Compliance Dept',
      expiryDate: newExpiry || '2028-12-31',
      linkedRequirementCodes: newReqCode ? [newReqCode] : [],
      matchConfidence: 98,
    });

    setShowUploadDrawer(false);
    setNewTitle('');
    setNewIssuer('');
    setNewExpiry('');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150 relative">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Evidence & Credentials Repository
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Audit-ready vault of verified certificates, security compliance audits, and corporate credentials.
          </p>
        </div>

        <button
          onClick={() => setShowUploadDrawer(true)}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Upload Evidence Item</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search evidence by title, issuer, or linked code..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-brand-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Evidence Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEvidence.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4 text-xs group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100 shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.verifiedStatus === 'Verified'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : item.verifiedStatus === 'Expiring Soon'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
                >
                  {item.verifiedStatus}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-xs leading-snug group-hover:text-brand-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1">Issued by: {item.issuer}</p>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Match Confidence:</span>
                  <span className="font-mono font-bold text-emerald-700">{item.matchConfidence}%</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Valid Until:</span>
                  <span className="font-medium text-slate-800">{item.expiryDate || 'N/A'}</span>
                </div>
              </div>

              {item.linkedRequirementCodes.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block mb-1">
                    Linked Requirement Codes
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {item.linkedRequirementCodes.map((code) => (
                      <span
                        key={code}
                        className="font-mono font-bold text-[10px] px-2 py-0.5 bg-slate-100 text-slate-800 rounded border border-slate-200"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">{item.size} • {item.uploadedAt}</span>
              <button
                onClick={() => deleteEvidenceItem(item.id)}
                className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                title="Remove evidence"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Evidence Modal / Drawer */}
      {showUploadDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in">
          <div
            className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900">Upload Verified Evidence</h3>
              <button
                onClick={() => setShowUploadDrawer(false)}
                className="text-slate-400 hover:text-slate-700 text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Evidence Document Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Irrevocable Bank Guarantee Bond - HDFC #9012"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Issuing Authority / Registrar
                  </label>
                  <input
                    type="text"
                    value={newIssuer}
                    onChange={(e) => setNewIssuer(e.target.value)}
                    placeholder="e.g. HDFC Commercial Bank"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    value={newExpiry}
                    onChange={(e) => setNewExpiry(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Link to Requirement Code
                </label>
                <input
                  type="text"
                  value={newReqCode}
                  onChange={(e) => setNewReqCode(e.target.value)}
                  placeholder="e.g. FIN-02"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowUploadDrawer(false)}
                  className="px-3.5 py-1.5 border border-slate-300 text-slate-700 rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold shadow-sm"
                >
                  Save to Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
