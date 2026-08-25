import React, { useState } from 'react';
import {
  X,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { DocumentItem } from '../types';

const CATEGORIES: DocumentItem['category'][] = [
  'Tender',
  'Contract',
  'Policy',
  'Procurement',
  'Grant',
  'SOP',
  'Regulation',
];

export const UploadModal: React.FC = () => {
  const { isUploadModalOpen, setIsUploadModalOpen, uploadDocument } = useDocOps();
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [category, setCategory] = useState<DocumentItem['category']>('Tender');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadStep, setUploadStep] = useState(0);

  if (!isUploadModalOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 100 * 1024 * 1024) {
        alert('File size exceeds maximum allowed threshold of 100 MB.');
        return;
      }
      setFile(selected);
      setFileName(selected.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const dropped = e.dataTransfer.files[0];
      if (dropped.size > 100 * 1024 * 1024) {
        alert('File size exceeds maximum allowed threshold of 100 MB.');
        return;
      }
      setFile(dropped);
      setFileName(dropped.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleStartUpload = async () => {
    if (!fileName.trim()) return;

    setIsProcessing(true);
    setUploadStep(1); // Ingestion & OCR

    setTimeout(() => setUploadStep(2), 700); // Clause Extraction
    setTimeout(() => setUploadStep(3), 1500); // Evidence Matching & Readiness Score

    await uploadDocument({
      name: fileName.trim(),
      category,
      size: file ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : '4.2 MB',
    });

    setTimeout(() => {
      setIsProcessing(false);
      setIsUploadModalOpen(false);
      setFile(null);
      setFileName('');
      setUploadStep(0);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Ingest Document</h3>
              <p className="text-[11px] text-slate-500">Upload PDF, DOCX, or RFP packages for AI intelligence extraction</p>
            </div>
          </div>
          <button
            onClick={() => !isProcessing && setIsUploadModalOpen(false)}
            disabled={isProcessing}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs">
          {/* Drag & Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
              isDragging
                ? 'border-brand-500 bg-brand-50/50'
                : file
                ? 'border-emerald-300 bg-emerald-50/30'
                : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
            }`}
            onClick={() => document.getElementById('file-input-modal')?.click()}
          >
            <input
              id="file-input-modal"
              type="file"
              accept=".pdf,.docx,.xlsx,.txt"
              className="hidden"
              onChange={handleFileChange}
              disabled={isProcessing}
            />
            {file ? (
              <div className="flex flex-col items-center">
                <FileText className="w-8 h-8 text-emerald-600 mb-2" />
                <span className="font-semibold text-slate-900 text-xs">{file.name}</span>
                <span className="text-[10px] text-slate-500 mt-0.5">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for AI extraction
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <UploadCloud className="w-8 h-8 text-slate-400 mb-2" />
                <span className="font-semibold text-slate-800 text-xs">
                  Drag & drop your document here, or <span className="text-brand-600 underline">browse</span>
                </span>
                <span className="text-[10px] text-slate-400 mt-1">
                  Supports PDF, DOCX, XLSX (Up to 100 MB per file)
                </span>
              </div>
            )}
          </div>

          {/* Quick Sample Presets */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-700 flex items-center justify-between">
              <span>Or Select a Sample Preset to Ingest:</span>
              <span className="text-[10px] text-brand-600 font-normal">Instant 1-Click Load</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'National Infrastructure Tender 2026', cat: 'Tender' as const, size: '14.8 MB' },
                { name: 'Vendor Master Agreement — Apex Systems', cat: 'Contract' as const, size: '3.2 MB' },
                { name: 'University State Procurement Policy', cat: 'Policy' as const, size: '6.1 MB' },
                { name: 'CleanTech Federal Grant Guidelines', cat: 'Grant' as const, size: '5.7 MB' },
              ].map((sample) => (
                <button
                  key={sample.name}
                  type="button"
                  onClick={() => {
                    setFileName(sample.name);
                    setCategory(sample.cat);
                  }}
                  className="p-2 text-left bg-slate-50 hover:bg-brand-50/70 border border-slate-200 hover:border-brand-300 rounded-lg transition-all"
                >
                  <div className="font-semibold text-slate-800 text-[11px] truncate">{sample.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{sample.cat} • {sample.size}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Document Details Form */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Document Title
              </label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="e.g. Master Cloud Services Tender 2026"
                disabled={isProcessing}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500 focus:ring-1 focus:ring-brand-500 disabled:bg-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Document Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  disabled={isProcessing}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500 disabled:bg-slate-100"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Extraction Pipeline
                </label>
                <div className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-600 flex items-center justify-between text-xs">
                  <span>Full Intelligence (Deep OCR)</span>
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Live Progress Stepper during processing */}
          {isProcessing && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-800">
                <span className="flex items-center space-x-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-600" />
                  <span>AI Extraction in Progress...</span>
                </span>
                <span className="text-brand-600 font-mono">
                  {uploadStep === 1 ? '33%' : uploadStep === 2 ? '67%' : '100%'}
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-brand-600 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${(uploadStep / 3) * 100}%` }}
                ></div>
              </div>
              <div className="text-[10px] text-slate-500 flex justify-between pt-1">
                <span className={uploadStep >= 1 ? 'text-brand-700 font-medium' : ''}>1. OCR Ingestion</span>
                <span className={uploadStep >= 2 ? 'text-brand-700 font-medium' : ''}>2. Requirements & Risks</span>
                <span className={uploadStep >= 3 ? 'text-brand-700 font-medium' : ''}>3. Gap & Evidence Mapping</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end space-x-2">
          <button
            onClick={() => setIsUploadModalOpen(false)}
            disabled={isProcessing}
            className="px-3.5 py-1.5 border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleStartUpload}
            disabled={!fileName.trim() || isProcessing}
            className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm disabled:opacity-50 flex items-center space-x-1.5"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>Start Extraction</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
