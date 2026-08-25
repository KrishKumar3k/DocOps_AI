import React, { useState } from 'react';
import {
  X,
  Download,
  FileText,
  FileSpreadsheet,
  Printer,
  CheckCircle2,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

export const ExportReportModal: React.FC = () => {
  const {
    isExportModalOpen,
    setIsExportModalOpen,
    documents,
    requirements,
    risks,
    conflicts,
    actions,
    overallReadinessScore,
    showToast,
  } = useDocOps();

  const [reportType, setReportType] = useState<'executive' | 'requirements' | 'risks'>('executive');
  const [includeExcerpts, setIncludeExcerpts] = useState(true);

  if (!isExportModalOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    let content = `# DocOps AI — Executive Compliance & Readiness Audit Report\n`;
    content += `Generated on: ${new Date().toLocaleDateString()} | Workspace: Enterprise Procurement & Legal Vault\n`;
    content += `Overall Readiness Score: ${overallReadinessScore}%\n\n`;
    content += `## 1. Document Corpus Overview\n`;
    documents.forEach((d) => {
      content += `- **${d.name}** (${d.category}, ${d.pagesCount} pages) — Status: ${d.status} | Readiness: ${d.readinessScore}%\n`;
    });
    content += `\n## 2. Critical Risks & Detected Conflicts\n`;
    risks.forEach((r) => {
      content += `- [${r.severity}] **${r.title}** (Doc: ${r.docTitle}, Page ${r.sourcePage})\n  Assessment: ${r.aiAssessment}\n  Recommendation: ${r.recommendedAction}\n`;
    });
    conflicts.forEach((c) => {
      content += `- [Conflict: ${c.severity}] **${c.title}**\n  Clause A: ${c.sourceAExcerpt}\n  Clause B: ${c.sourceBExcerpt}\n  Assessment: ${c.aiAssessment}\n`;
    });
    content += `\n## 3. Extracted Requirements & Gap Matrix\n`;
    requirements.forEach((req) => {
      content += `- [${req.code}] **${req.title}** (${req.category}) — Status: ${req.status} (Confidence: ${req.confidenceScore}%)\n  Gap: ${req.gapDescription || 'None'}\n`;
      if (includeExcerpts) {
        content += `  Citation: "${req.sourceExcerpt}" (Page ${req.sourcePage})\n`;
      }
    });

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DocOps_Compliance_Report_${new Date().toISOString().split('T')[0]}.md`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Executive Report downloaded as Markdown.', 'success');
  };

  const sanitizeCSVCell = (val: string | number | undefined) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    // Prevent CSV formula injection if value starts with =, +, -, @, \t, \r
    if (/^[=+\-@\t\r]/.test(str)) {
      return `"'${str}"`;
    }
    return `"${str}"`;
  };

  const handleDownloadCSV = () => {
    let csv = `Code,Title,Category,Status,Confidence,Document,Page,Gap Description\n`;
    requirements.forEach((r) => {
      csv += `${sanitizeCSVCell(r.code)},${sanitizeCSVCell(r.title)},${sanitizeCSVCell(r.category)},${sanitizeCSVCell(r.status)},${sanitizeCSVCell(`${r.confidenceScore}%`)},${sanitizeCSVCell(r.docTitle)},${r.sourcePage},${sanitizeCSVCell(r.gapDescription || '')}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DocOps_Requirements_Matrix_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Requirements matrix exported to CSV.', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Export Intelligence & Compliance Report</h3>
              <p className="text-[11px] text-slate-500">Generate audit-ready reports, data sheets, and executive briefs</p>
            </div>
          </div>
          <button
            onClick={() => setIsExportModalOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs">
          {/* Report Type Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-2">
              Select Report Scope
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setReportType('executive')}
                className={`p-3 rounded-lg border text-left transition-all ${
                  reportType === 'executive'
                    ? 'border-brand-500 bg-brand-50/60 ring-1 ring-brand-500'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold text-slate-900">Executive Brief</div>
                <p className="text-[10px] text-slate-500 mt-1">Readiness score, KPIs, top risks & conflicts</p>
              </button>

              <button
                type="button"
                onClick={() => setReportType('requirements')}
                className={`p-3 rounded-lg border text-left transition-all ${
                  reportType === 'requirements'
                    ? 'border-brand-500 bg-brand-50/60 ring-1 ring-brand-500'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold text-slate-900">Requirements Matrix</div>
                <p className="text-[10px] text-slate-500 mt-1">Full compliance breakdown, gaps & evidence</p>
              </button>

              <button
                type="button"
                onClick={() => setReportType('risks')}
                className={`p-3 rounded-lg border text-left transition-all ${
                  reportType === 'risks'
                    ? 'border-brand-500 bg-brand-50/60 ring-1 ring-brand-500'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-semibold text-slate-900">Risk & Action Sheet</div>
                <p className="text-[10px] text-slate-500 mt-1">Mitigation actions, assignees & deadlines</p>
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeExcerpts}
                onChange={(e) => setIncludeExcerpts(e.target.checked)}
                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="font-medium text-slate-700 text-xs">
                Include OCR Document Citations & Page References
              </span>
            </label>
          </div>

          {/* Live Preview Box */}
          <div className="p-3.5 bg-slate-900 text-slate-200 rounded-lg font-mono text-[11px] space-y-1">
            <div className="text-slate-400 flex items-center justify-between text-[10px] pb-1 border-b border-slate-800">
              <span>REPORT PREVIEW</span>
              <span>READINESS: {overallReadinessScore}%</span>
            </div>
            <p className="text-white font-bold pt-1">DocOps AI Compliance Audit — {documents[0]?.name}</p>
            <p className="text-slate-400">Total Indexed Reqs: {requirements.length} | Open Gaps: {requirements.filter(r => r.status === 'Evidence Missing').length}</p>
            <p className="text-slate-400">Active Risks: {risks.filter(r => r.status === 'Open').length} | Unresolved Conflicts: {conflicts.filter(c => c.status === 'Unresolved').length}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-300 text-slate-700 bg-white hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print View</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleDownloadCSV}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 border border-slate-300 text-slate-700 bg-white hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download Markdown / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
