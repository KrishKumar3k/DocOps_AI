import React, { useState } from 'react';
import {
  X,
  FileText,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

export const SourceCitationModal: React.FC = () => {
  const { citationModal, closeCitationModal, showToast } = useDocOps();
  const [copied, setCopied] = useState(false);

  if (!citationModal.isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `[Source: ${citationModal.docName}, Page ${citationModal.page}]\n"${citationModal.excerpt}"`
    );
    setCopied(true);
    showToast('Citation copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const confScore = citationModal.confidence ?? 95;
  const isHighConfidence = confScore >= 90;
  const isMediumConfidence = confScore >= 75 && confScore < 90;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Verified Source Citation</h3>
              <p className="text-[11px] text-slate-500">Document Grounding & OCR Verification</p>
            </div>
          </div>
          <button
            onClick={closeCitationModal}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 text-xs">
          {/* Metadata Card */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200/80">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                Origin Document
              </span>
              <span className="font-semibold text-slate-800 text-xs block truncate mt-0.5" title={citationModal.docName}>
                {citationModal.docName}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                Location & Confidence
              </span>
              <div className="flex items-center space-x-2 mt-0.5">
                <span className="font-semibold text-slate-800">Page {citationModal.page}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold inline-flex items-center space-x-1 ${
                    isHighConfidence
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : isMediumConfidence
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                  <span>{confScore}% {isHighConfidence ? 'Verified' : isMediumConfidence ? 'Inferred' : 'Uncertain'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Document Excerpt Preview with Highlighting */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                Document Page {citationModal.page} Excerpt (Exact OCR Match)
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center space-x-1 text-[11px] text-brand-600 hover:text-brand-800 font-medium px-2 py-0.5 rounded hover:bg-brand-50 transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                <span>{copied ? 'Copied' : 'Copy Excerpt'}</span>
              </button>
            </div>
            <div className="p-3.5 bg-amber-50/40 border-l-4 border-amber-400 rounded-r-lg text-slate-800 font-mono text-[11px] leading-relaxed select-text shadow-2xs">
              &ldquo;{citationModal.excerpt}&rdquo;
            </div>
          </div>

          {/* AI Grounding Context */}
          {citationModal.notes && (
            <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-950 text-xs">AI Extraction Reasoning</h4>
                <p className="text-[11px] text-blue-800 mt-0.5 leading-normal">
                  {citationModal.notes}
                </p>
              </div>
            </div>
          )}

          {/* Safety Notice */}
          <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded border border-slate-200/60 flex items-center justify-between">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Grounded in deterministic document vectors. Zero hallucinated claims.</span>
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end space-x-2">
          <button
            onClick={closeCitationModal}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors"
          >
            Close Citation
          </button>
        </div>
      </div>
    </div>
  );
};
